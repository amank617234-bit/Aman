"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import type {
  Invoice,
  InvoiceStatus,
  InvoiceSummaryStats,
  InvoiceFilters,
  SortField,
  SortDir,
  ToastMessage,
} from "../types/invoice";
import {
  fetchInvoices,
  updateInvoiceStatus,
  deleteInvoice,
  duplicateInvoice,
  exportInvoicesCSV,
} from "../services/invoice.service";
import { ROWS_PER_PAGE_OPTIONS } from "../constants/invoiceStatus";

export function useInvoices() {
  // ─── Data state ───────────────────────────────────────────────────────────
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ─── Toast ────────────────────────────────────────────────────────────────
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (type: ToastMessage["type"], message: string) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, type, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ─── Filters ──────────────────────────────────────────────────────────────
  const [filters, setFilters] = useState<InvoiceFilters>({
    search: "",
    status: "",
    paymentMethod: "",
    dateFrom: "",
    dateTo: "",
    amountMin: "",
    amountMax: "",
  });

  // ─── Sort ─────────────────────────────────────────────────────────────────
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  // ─── Pagination ───────────────────────────────────────────────────────────
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_OPTIONS[0]);

  // ─── Modals ───────────────────────────────────────────────────────────────
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingIds, setUpdatingIds] = useState<Set<string>>(new Set());

  // ─── Load invoices ────────────────────────────────────────────────────────
  const loadInvoices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchInvoices();
      setInvoices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load invoices");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInvoices();
  }, [loadInvoices]);

  // ─── Filtered + sorted + paginated ───────────────────────────────────────
  const filtered = useMemo(() => {
    const s = filters.search.toLowerCase();
    return invoices
      .filter((inv) => {
        if (
          s &&
          !inv.invoiceNumber.toLowerCase().includes(s) &&
          !inv.client.toLowerCase().includes(s) &&
          !inv.email.toLowerCase().includes(s) &&
          !inv.company.toLowerCase().includes(s)
        )
          return false;
        if (filters.status && inv.status !== filters.status) return false;
        if (filters.paymentMethod && inv.paymentMethod !== filters.paymentMethod)
          return false;
        if (filters.dateFrom && inv.issueDate < filters.dateFrom) return false;
        if (filters.dateTo && inv.issueDate > filters.dateTo) return false;
        if (filters.amountMin && inv.totalAmount < Number(filters.amountMin))
          return false;
        if (filters.amountMax && inv.totalAmount > Number(filters.amountMax))
          return false;
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        switch (sortField) {
          case "invoiceNumber":
            cmp = a.invoiceNumber.localeCompare(b.invoiceNumber);
            break;
          case "client":
            cmp = a.client.localeCompare(b.client);
            break;
          case "totalAmount":
            cmp = a.totalAmount - b.totalAmount;
            break;
          case "issueDate":
            cmp = a.issueDate.localeCompare(b.issueDate);
            break;
          case "dueDate":
            cmp = (a.dueDate || "").localeCompare(b.dueDate || "");
            break;
          case "createdAt":
            cmp = a.createdAt.localeCompare(b.createdAt);
            break;
        }
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [invoices, filters, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * rowsPerPage,
    safePage * rowsPerPage
  );

  // ─── Summary stats ────────────────────────────────────────────────────────
  const summaryStats = useMemo<InvoiceSummaryStats>(() => {
    const sum = (status: InvoiceStatus) =>
      invoices
        .filter((i) => i.status === status)
        .reduce((acc, i) => acc + i.totalAmount, 0);

    return {
      total: invoices.length,
      totalRevenue: invoices.reduce((acc, i) => acc + i.totalAmount, 0),
      paid: invoices.filter((i) => i.status === "PAID").length,
      paidAmount: sum("PAID"),
      pending: invoices.filter((i) => i.status === "SENT" || i.status === "VIEWED").length,
      pendingAmount: sum("SENT") + sum("VIEWED"),
      overdue: invoices.filter((i) => i.status === "OVERDUE").length,
      overdueAmount: sum("OVERDUE"),
      cancelled: invoices.filter((i) => i.status === "CANCELLED").length,
      cancelledAmount: sum("CANCELLED"),
      draft: invoices.filter((i) => i.status === "DRAFT").length,
      draftAmount: sum("DRAFT"),
    };
  }, [invoices]);

  // ─── Sorting toggle ───────────────────────────────────────────────────────
  const toggleSort = useCallback(
    (field: SortField) => {
      if (sortField === field) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortField(field);
        setSortDir("asc");
      }
    },
    [sortField]
  );

  // ─── Status update ────────────────────────────────────────────────────────
  const handleStatusChange = useCallback(
    async (id: string, status: InvoiceStatus) => {
      setUpdatingIds((prev) => new Set(prev).add(id));
      try {
        await updateInvoiceStatus(id, status);
        setInvoices((prev) =>
          prev.map((inv) => (inv.id === id ? { ...inv, status } : inv))
        );
        setViewingInvoice((prev) =>
          prev?.id === id ? { ...prev, status } : prev
        );
        addToast("success", `Status updated to ${status}`);
      } catch (err) {
        addToast(
          "error",
          err instanceof Error ? err.message : "Failed to update status"
        );
      } finally {
        setUpdatingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
    },
    [addToast]
  );

  // ─── Delete ───────────────────────────────────────────────────────────────
  const handleDeleteConfirm = useCallback(async () => {
    if (!deletingId) return;
    try {
      await deleteInvoice(deletingId);
      setInvoices((prev) => prev.filter((inv) => inv.id !== deletingId));
      if (viewingInvoice?.id === deletingId) setViewingInvoice(null);
      setDeletingId(null);
      addToast("success", "Invoice deleted successfully");
    } catch (err) {
      addToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete invoice"
      );
    }
  }, [deletingId, viewingInvoice, addToast]);

  // ─── Duplicate ────────────────────────────────────────────────────────────
  const handleDuplicate = useCallback(
    async (invoice: Invoice) => {
      try {
        await duplicateInvoice(invoice);
        await loadInvoices();
        addToast("success", "Invoice duplicated successfully");
      } catch (err) {
        addToast(
          "error",
          err instanceof Error ? err.message : "Failed to duplicate invoice"
        );
      }
    },
    [loadInvoices, addToast]
  );

  // ─── CSV Export ───────────────────────────────────────────────────────────
  const handleExportCSV = useCallback(() => {
    exportInvoicesCSV(filtered);
    addToast("success", `Exported ${filtered.length} invoices to CSV`);
  }, [filtered, addToast]);

  // ─── Reset page when filters change ──────────────────────────────────────
  useEffect(() => {
    setPage(1);
  }, [filters, sortField, sortDir, rowsPerPage]);

  return {
    // data
    invoices,
    paginated,
    filtered,
    loading,
    error,
    summaryStats,
    // toasts
    toasts,
    addToast,
    removeToast,
    // filters
    filters,
    setFilters,
    // sort
    sortField,
    sortDir,
    toggleSort,
    // pagination
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    totalPages,
    // modals
    viewingInvoice,
    setViewingInvoice,
    deletingId,
    setDeletingId,
    updatingIds,
    // actions
    handleStatusChange,
    handleDeleteConfirm,
    handleDuplicate,
    handleExportCSV,
    loadInvoices,
  };
}
