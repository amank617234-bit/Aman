"use client";

import InvoiceItem from "./InvoiceItem";
import InvoiceFormSummary from "./InvoiceFormSummary";
import InvoicePreview from "./InvoicePreview";
import { useInvoiceForm } from "../hooks/useInvoiceForm";

export default function InvoiceForm() {
  const {
    items,
    setItems,
    showPreview,
    setShowPreview,
    invoiceNumber,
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
    validationErrors,
    handleSave,
    handleSubmitInvoice,
    downloadPDF,
    isDownloadingPDF,
    pdfError,
    sanitizeGstNumber,
    sanitizePanNumber,
  } = useInvoiceForm();

  const isEditMode = !!editId;

  return (
    <div className="space-y-6">
      {/* ── Success Banner ──────────────────────────────────────────────── */}
      {submitSuccess && (
        <div className="rounded-2xl bg-emerald-900/30 border border-emerald-500/40 p-4 text-emerald-300 text-sm flex items-center gap-3">
          <span className="text-xl">✅</span>
          <span>
            Invoice {isEditMode ? "updated" : "created"} successfully!
            Redirecting to invoice list…
          </span>
        </div>
      )}

      {/* ── Submit Error ─────────────────────────────────────────────────── */}
      {submitError && (
        <div className="rounded-2xl bg-rose-900/20 border border-rose-500/30 p-4 text-rose-300 text-sm flex items-center gap-3">
          <span className="text-xl">⚠️</span>
          <span>{submitError}</span>
        </div>
      )}

      {/* ── Invoice Information ──────────────────────────────────────────── */}
      <div className="rounded-3xl bg-[#071028] p-6">
        <h2 className="mb-4 text-xl font-bold text-white">
          Invoice Information
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Invoice Number
            </label>
            <input
              value={invoiceNumber}
              readOnly
              className="w-full rounded-xl bg-slate-900 p-3 text-white opacity-70 cursor-default"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Invoice Date
            </label>
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="w-full rounded-xl bg-slate-900 p-3 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl bg-slate-900 p-3 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Invoice Status
            </label>
            <select
              value={status}
              onChange={(e) => {
                const nextStatus = e.target.value;
                setStatus(nextStatus);
                if (nextStatus !== "OVERDUE") setPenaltyAmount(0);
              }}
              className="w-full rounded-xl bg-slate-900 p-3 text-white"
            >
              <option value="DRAFT">Draft</option>
              <option value="SENT">Sent</option>
              <option value="VIEWED">Viewed</option>
              <option value="PAID">Paid</option>
              <option value="PARTIALLY_PAID">Partially Paid</option>
              <option value="OVERDUE">Overdue</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Seller Details ───────────────────────────────────────────────── */}
      <div className="rounded-3xl bg-[#071028] p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Seller Details</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            value={sellerDetails.businessName}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, businessName: e.target.value })
            }
            placeholder="Business Name"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.contactName}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, contactName: e.target.value })
            }
            placeholder="Contact Name"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            type="email"
            value={sellerDetails.email}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, email: e.target.value })
            }
            placeholder="Email"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.phone}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, phone: e.target.value })
            }
            placeholder="Phone"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.gstNumber}
            onChange={(e) =>
              setSellerDetails({
                ...sellerDetails,
                gstNumber: sanitizeGstNumber(e.target.value),
              })
            }
            placeholder="GST Number (15 chars)"
            maxLength={15}
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.panNumber || ""}
            onChange={(e) =>
              setSellerDetails({
                ...sellerDetails,
                panNumber: sanitizePanNumber(e.target.value),
              })
            }
            placeholder="PAN Number (10 chars)"
            maxLength={10}
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.address}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, address: e.target.value })
            }
            placeholder="Address"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.city}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, city: e.target.value })
            }
            placeholder="City"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.state}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, state: e.target.value })
            }
            placeholder="State"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={sellerDetails.postalCode}
            onChange={(e) =>
              setSellerDetails({ ...sellerDetails, postalCode: e.target.value })
            }
            placeholder="Postal Code"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
        </div>
      </div>

      {/* ── Customer Details ─────────────────────────────────────────────── */}
      <div className="rounded-3xl bg-[#071028] p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Customer Details</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            value={customerName}
            onChange={(e) => {
              const value = e.target.value;
              setCustomerName(value);
              setCustomerDetails((prev) => ({ ...prev, customerName: value }));
            }}
            placeholder="Customer Name"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.companyName}
            onChange={(e) =>
              setCustomerDetails({
                ...customerDetails,
                companyName: e.target.value,
              })
            }
            placeholder="Company Name"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            type="email"
            value={customerDetails.email}
            onChange={(e) =>
              setCustomerDetails({ ...customerDetails, email: e.target.value })
            }
            placeholder="Email"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.phone}
            onChange={(e) =>
              setCustomerDetails({ ...customerDetails, phone: e.target.value })
            }
            placeholder="Phone"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.gstNumber}
            onChange={(e) =>
              setCustomerDetails({
                ...customerDetails,
                gstNumber: sanitizeGstNumber(e.target.value),
              })
            }
            placeholder="GST Number (15 chars)"
            maxLength={15}
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.panNumber || ""}
            onChange={(e) =>
              setCustomerDetails({
                ...customerDetails,
                panNumber: sanitizePanNumber(e.target.value),
              })
            }
            placeholder="PAN Number (10 chars)"
            maxLength={10}
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.address}
            onChange={(e) =>
              setCustomerDetails({
                ...customerDetails,
                address: e.target.value,
              })
            }
            placeholder="Address"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.city}
            onChange={(e) =>
              setCustomerDetails({ ...customerDetails, city: e.target.value })
            }
            placeholder="City"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.state}
            onChange={(e) =>
              setCustomerDetails({ ...customerDetails, state: e.target.value })
            }
            placeholder="State"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
          <input
            value={customerDetails.postalCode}
            onChange={(e) =>
              setCustomerDetails({
                ...customerDetails,
                postalCode: e.target.value,
              })
            }
            placeholder="Postal Code"
            className="rounded-xl bg-slate-900 p-4 text-white"
          />
        </div>
      </div>

      {/* ── Notes & Terms ────────────────────────────────────────────────── */}
      <div className="rounded-3xl bg-[#071028] p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Notes & Terms</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Optional notes"
              className="w-full rounded-xl bg-slate-900 p-4 text-white resize-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Terms</label>
            <textarea
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              rows={3}
              placeholder="Payment terms and conditions"
              className="w-full rounded-xl bg-slate-900 p-4 text-white resize-none"
            />
          </div>
        </div>
      </div>

      {/* ── Overdue Penalty ──────────────────────────────────────────────── */}
      {status === "OVERDUE" && (
        <div className="rounded-3xl bg-[#071028] p-6">
          <h2 className="mb-4 text-xl font-bold text-white">
            Overdue Penalty
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            Overdue invoices require a penalty amount added to the invoice
            total without GST.
          </p>
          <div className="max-w-sm space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Penalty Amount (₹)
            </label>
            <input
              type="number"
              min="0"
              value={penaltyAmount}
              onChange={(e) => setPenaltyAmount(Number(e.target.value))}
              placeholder="Enter overdue penalty"
              className="w-full rounded-xl bg-slate-900 p-3 text-white"
            />
          </div>
        </div>
      )}

      {/* ── Items ────────────────────────────────────────────────────────── */}
      <InvoiceItem items={items} setItems={setItems} />
      <InvoiceFormSummary items={items} penaltyAmount={penaltyAmount} />

      {/* ── Validation errors ─────────────────────────────────────────────── */}
      {validationErrors.length > 0 && (
        <div className="rounded-3xl border border-red-400 bg-red-950/20 p-4 text-sm text-red-200">
          <div className="font-semibold text-red-100 mb-2">
            Please fix the following issues before saving:
          </div>
          <ul className="list-disc space-y-1 pl-5">
            {validationErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ── Action buttons ───────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-4">
        {/* Save Draft — only shown when not editing a real invoice */}
        {!isEditMode && (
          <button
            onClick={handleSave}
            disabled={isSaving || validationErrors.length > 0}
            className="rounded-xl bg-yellow-500 px-6 py-3 text-white hover:bg-yellow-600 disabled:opacity-50 transition font-medium"
          >
            {isSaving ? "Saving…" : draftId ? "Update Draft" : "Save Draft"}
          </button>
        )}

        {/* Submit / Publish */}
        <button
          onClick={handleSubmitInvoice}
          disabled={
            isSubmitting || submitSuccess || validationErrors.length > 0
          }
          className="rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700 disabled:opacity-50 transition font-medium"
        >
          {isSubmitting
            ? isEditMode
              ? "Updating…"
              : "Creating…"
            : isEditMode
            ? "✅ Update Invoice"
            : "🚀 Create Invoice"}
        </button>

        {/* Generate Preview */}
        <button
          onClick={() => setShowPreview(true)}
          className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition font-medium"
        >
          👁 Preview PDF
        </button>

        {/* Download PDF */}
        <button
          onClick={downloadPDF}
          disabled={isDownloadingPDF}
          className="rounded-xl bg-slate-600 px-6 py-3 text-white hover:bg-slate-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDownloadingPDF ? "⏳ Generating…" : "📄 Download PDF"}
        </button>

        {pdfError && (
          <p className="w-full text-sm text-rose-400 mt-1">{pdfError}</p>
        )}

        {/* View Drafts */}
        {!isEditMode && (
          <button
            type="button"
            onClick={() => window.location.assign("/invoices/drafts")}
            className="rounded-xl bg-slate-700 px-6 py-3 text-white hover:bg-slate-600 transition font-medium"
          >
            View Drafts
          </button>
        )}

        {/* Back to list when editing */}
        {isEditMode && (
          <button
            type="button"
            onClick={() => window.location.assign("/invoices")}
            className="rounded-xl bg-slate-700 px-6 py-3 text-white hover:bg-slate-600 transition font-medium"
          >
            ← Back to Invoices
          </button>
        )}
      </div>

      {/* ── PDF Preview Modal ─────────────────────────────────────────────── */}
      <InvoicePreview
        open={showPreview}
        onClose={() => setShowPreview(false)}
        onEdit={() => setShowPreview(false)}
        customerName={customerName || customerDetails.customerName}
        invoiceNumber={invoiceNumber}
        invoiceDate={invoiceDate}
        dueDate={dueDate}
        status={status}
        penaltyAmount={penaltyAmount}
        notes={notes}
        sellerDetails={sellerDetails}
        customerDetails={customerDetails}
        items={items}
      />
    </div>
  );
}