"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createInvoice, fetchInvoiceById, updateInvoice } from "../services/invoice.service";
import { downloadInvoicePDF } from "../utils/invoicePdf";

export const emptySellerDetails = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  gstNumber: "",
  panNumber: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
};

export const emptyCustomerDetails = {
  customerName: "",
  companyName: "",
  email: "",
  phone: "",
  gstNumber: "",
  panNumber: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
};

export function useInvoiceForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ─── Generate unique invoice number ────────────────────────────────────────
  const generateUniqueInvoiceNumber = () => {
    const storageKey = "invoiceNumbers";
    try {
      if (typeof window === "undefined") {
        return String(Math.floor(100000 + Math.random() * 900000));
      }
      const stored = window.localStorage.getItem(storageKey);
      const existingNumbers = stored ? (JSON.parse(stored) as string[]) : [];
      const used = new Set(existingNumbers);
      let candidate = "";
      do {
        candidate = String(Math.floor(100000 + Math.random() * 900000));
      } while (used.has(candidate));
      used.add(candidate);
      window.localStorage.setItem(storageKey, JSON.stringify(Array.from(used)));
      return candidate;
    } catch {
      return String(Math.floor(100000 + Math.random() * 900000));
    }
  };

  const sanitizeGstNumber = (value: string) =>
    value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15);
  const sanitizePanNumber = (value: string) =>
    value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);

  // ─── Form state ────────────────────────────────────────────────────────────
  const [items, setItems] = useState([
    { description: "", qty: 1, rate: 0, gstRate: 18 },
  ]);
  const [showPreview, setShowPreview] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState(() =>
    generateUniqueInvoiceNumber()
  );
  const [invoiceDate, setInvoiceDate] = useState(
    () => new Date().toISOString().slice(0, 10)
  );
  const [dueDate, setDueDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [status, setStatus] = useState("DRAFT");
  const [penaltyAmount, setPenaltyAmount] = useState(0);
  const [sellerDetails, setSellerDetails] = useState(emptySellerDetails);
  const [customerDetails, setCustomerDetails] = useState(emptyCustomerDetails);
  const [notes, setNotes] = useState("");
  const [terms, setTerms] = useState("");

  // ─── Draft / edit state ────────────────────────────────────────────────────
  const [draftId, setDraftId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const loadedDraftIdRef = useRef<string | null>(null);
  const loadedEditIdRef = useRef<string | null>(null);

  // ─── Computed totals ───────────────────────────────────────────────────────
  const visibleItems = items.filter(
    (item) => item.description?.trim() || item.rate > 0
  );
  const subtotal = visibleItems.reduce(
    (sum, item) => sum + item.qty * item.rate,
    0
  );
  const taxAmount = visibleItems.reduce(
    (sum, item) => sum + item.qty * item.rate * ((item.gstRate ?? 18) / 100),
    0
  );
  const totalAmount = subtotal + taxAmount + penaltyAmount;

  // ─── Validation ────────────────────────────────────────────────────────────
  const validateInvoiceForm = () => {
    const errors: string[] = [];
    const gstRegex = /^[A-Z0-9]{15}$/;
    const panRegex = /^[A-Z0-9]{10}$/;

    if (
      sellerDetails.gstNumber &&
      !gstRegex.test(sellerDetails.gstNumber)
    ) {
      errors.push(
        "Seller GST number must be 15 uppercase alphanumeric characters."
      );
    }
    if (
      customerDetails.gstNumber &&
      !gstRegex.test(customerDetails.gstNumber)
    ) {
      errors.push(
        "Customer GST number must be 15 uppercase alphanumeric characters."
      );
    }
    if (
      sellerDetails.panNumber &&
      !panRegex.test(sellerDetails.panNumber)
    ) {
      errors.push(
        "Seller PAN number must be 10 uppercase alphanumeric characters."
      );
    }
    if (
      customerDetails.panNumber &&
      !panRegex.test(customerDetails.panNumber)
    ) {
      errors.push(
        "Customer PAN number must be 10 uppercase alphanumeric characters."
      );
    }
    if (invoiceDate && Number.isNaN(Date.parse(invoiceDate))) {
      errors.push("Invoice date must be a valid date.");
    }
    if (dueDate && Number.isNaN(Date.parse(dueDate))) {
      errors.push("Due date must be a valid date.");
    }
    if (
      invoiceDate &&
      dueDate &&
      new Date(dueDate) < new Date(invoiceDate)
    ) {
      errors.push("Due date cannot be earlier than the invoice date.");
    }
    if (status === "OVERDUE" && penaltyAmount <= 0) {
      errors.push("Overdue invoices must include a penalty amount.");
    }

    return errors;
  };

  const validationErrors = validateInvoiceForm();

  // ─── Load draft from URL ───────────────────────────────────────────────────
  useEffect(() => {
    const draftIdFromUrl = searchParams?.get("draftId");
    if (!draftIdFromUrl || loadedDraftIdRef.current === draftIdFromUrl) return;

    loadedDraftIdRef.current = draftIdFromUrl;
    setDraftId(draftIdFromUrl);

    fetch(`/api/invoice-drafts?id=${encodeURIComponent(draftIdFromUrl)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Failed to load draft");
        return response.json();
      })
      .then((data) => {
        if (!data?.success || !data.invoiceDraft) return;
        const draft = data.invoiceDraft;
        setInvoiceNumber(
          draft.invoice_number || generateUniqueInvoiceNumber()
        );
        setInvoiceDate(
          draft.invoice_date
            ? new Date(draft.invoice_date).toISOString().slice(0, 10)
            : new Date().toISOString().slice(0, 10)
        );
        setDueDate(
          draft.due_date
            ? new Date(draft.due_date).toISOString().slice(0, 10)
            : ""
        );
        setStatus(draft.status || "DRAFT");
        setPenaltyAmount(draft.penalty_amount || 0);
        setSellerDetails({
          ...emptySellerDetails,
          ...(draft.seller_details || {}),
        });
        setCustomerDetails({
          ...emptyCustomerDetails,
          ...(draft.customer_details || {}),
        });
        setCustomerName(
          draft.customer_details?.customerName ||
            draft.customer_details?.customer_name ||
            ""
        );
        setNotes(draft.notes || "");
        setItems(
          Array.isArray(draft.items) && draft.items.length
            ? draft.items
            : [{ description: "", qty: 1, rate: 0, gstRate: 18 }]
        );
      })
      .catch((error) => {
        console.error("Failed to load draft:", error);
      });
  }, [searchParams]);

  // ─── Load existing invoice for editing ────────────────────────────────────
  useEffect(() => {
    const editIdFromUrl = searchParams?.get("editId");
    if (!editIdFromUrl || loadedEditIdRef.current === editIdFromUrl) return;

    loadedEditIdRef.current = editIdFromUrl;
    setEditId(editIdFromUrl);

    fetchInvoiceById(editIdFromUrl)
      .then((inv) => {
        setInvoiceNumber(inv.invoiceNumber);
        setInvoiceDate(inv.issueDate || new Date().toISOString().slice(0, 10));
        setDueDate(inv.dueDate || "");
        setStatus(inv.status || "DRAFT");
        setPenaltyAmount(0);
        setNotes(inv.notes || "");
        setTerms(inv.terms || "");

        if (inv.sellerDetails) {
          setSellerDetails({ ...emptySellerDetails, ...inv.sellerDetails });
        }
        if (inv.customerDetails) {
          setCustomerDetails({
            ...emptyCustomerDetails,
            ...inv.customerDetails,
          });
          setCustomerName(inv.customerDetails.customerName || inv.client);
        } else {
          setCustomerName(inv.client);
        }

        if (inv.items.length > 0) {
          setItems(
            inv.items.map((item) => ({
              description: item.description,
              qty: item.quantity,
              rate: item.unitPrice,
              gstRate: item.gstRate,
            }))
          );
        }
      })
      .catch((error) => {
        console.error("Failed to load invoice for editing:", error);
      });
  }, [searchParams]);

  // ─── Save as draft ─────────────────────────────────────────────────────────
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/invoice-drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: draftId || undefined,
          invoiceNumber,
          invoiceDate,
          dueDate,
          status,
          penaltyAmount,
          sellerDetails,
          customerDetails,
          subtotal,
          taxAmount,
          totalAmount,
          items,
          notes,
          terms,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save draft");
      }

      if (result.draft?.id) {
        setDraftId(String(result.draft.id));
        if (typeof window !== "undefined") {
          const url = new URL(window.location.href);
          url.searchParams.set("draftId", String(result.draft.id));
          window.history.replaceState({}, "", url.toString());
        }
      }
      alert("Invoice draft saved successfully");
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error ? error.message : "Unable to save draft"
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ─── Submit / publish invoice ──────────────────────────────────────────────
  const handleSubmitInvoice = useCallback(async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    const payload = {
      invoiceNumber,
      invoiceDate,
      dueDate,
      status,
      penaltyAmount,
      sellerDetails,
      customerDetails,
      notes,
      terms,
      items: visibleItems,
    };

    try {
      if (editId) {
        await updateInvoice(editId, payload);
      } else {
        await createInvoice(payload);
      }
      setSubmitSuccess(true);
      // Redirect to invoices list after short delay
      setTimeout(() => {
        router.push("/invoices");
      }, 1200);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Failed to submit invoice"
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [
    invoiceNumber,
    invoiceDate,
    dueDate,
    status,
    penaltyAmount,
    sellerDetails,
    customerDetails,
    notes,
    terms,
    visibleItems,
    editId,
    router,
  ]);

  const [isDownloadingPDF, setIsDownloadingPDF] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const downloadPDF = useCallback(async () => {
    if (isDownloadingPDF) return;
    setIsDownloadingPDF(true);
    setPdfError(null);
    try {
      // Build a temporary Invoice-shaped object from current form state
      const invoiceObj = {
        id: editId || "draft",
        invoiceNumber,
        client: customerName || customerDetails.customerName,
        email: customerDetails.email,
        company: customerDetails.companyName,
        amount: subtotal,
        taxAmount,
        totalAmount,
        status: status as any,
        paymentMethod: "",
        issueDate: invoiceDate,
        dueDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: "",
        notes,
        terms,
        items: visibleItems.map((item, i) => ({
          id: String(i),
          description: item.description,
          quantity: item.qty,
          unitPrice: item.rate,
          gstRate: item.gstRate,
          subtotal: item.qty * item.rate,
          taxAmount: item.qty * item.rate * ((item.gstRate ?? 18) / 100),
          totalAmount:
            item.qty * item.rate * (1 + (item.gstRate ?? 18) / 100),
        })),
        sellerDetails,
        customerDetails,
      };
      await downloadInvoicePDF(invoiceObj as any);
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : "Failed to generate PDF"
      );
    } finally {
      setIsDownloadingPDF(false);
    }
  }, [
    isDownloadingPDF,
    editId,
    invoiceNumber,
    customerName,
    customerDetails,
    subtotal,
    taxAmount,
    totalAmount,
    status,
    invoiceDate,
    dueDate,
    notes,
    terms,
    visibleItems,
    sellerDetails,
  ]);

  return {
    items,
    setItems,
    showPreview,
    setShowPreview,
    invoiceNumber,
    setInvoiceNumber,
    invoiceDate,
    setInvoiceDate,
    dueDate,
    setDueDate,
    customerName,
    setCustomerName,
    status,
    setStatus,
    penaltyAmount,
    setPenaltyAmount,
    sellerDetails,
    setSellerDetails,
    customerDetails,
    setCustomerDetails,
    notes,
    setNotes,
    terms,
    setTerms,
    draftId,
    editId,
    isSaving,
    isSubmitting,
    submitError,
    submitSuccess,
    subtotal,
    taxAmount,
    totalAmount,
    validationErrors,
    handleSave,
    handleSubmitInvoice,
    downloadPDF,
    isDownloadingPDF,
    pdfError,
    sanitizeGstNumber,
    sanitizePanNumber,
  };
}
