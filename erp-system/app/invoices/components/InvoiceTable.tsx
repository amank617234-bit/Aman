"use client";

import { useState } from "react";
import { useInvoices } from "../hooks/useInvoices";
import InvoiceSummary from "./InvoiceSummary";
import InvoiceSearch from "./InvoiceSearch";
import InvoiceStatusSelect from "./InvoiceStatusSelect";
import InvoiceActions from "./InvoiceActions";
import InvoicePagination from "./InvoicePagination";
import DeleteInvoiceModal from "./DeleteInvoiceModal";
import InvoiceViewModal from "./InvoiceViewModal";
import InvoiceToast from "./InvoiceToast";
import InvoicePreview from "./InvoicePreview";
import type { SortField, Invoice, InvoiceStatus } from "../types/invoice";
import { formatCurrency, formatDate } from "../utils/calculations";
import { exportInvoicesCSV } from "../services/invoice.service";
import { printInvoice } from "../utils/invoicePrint";
import { downloadInvoicePDF } from "../utils/invoicePdf";
import Link from "next/link";

const SORT_COLS: { field: SortField; label: string }[] = [
  { field: "invoiceNumber", label: "Invoice #" },
  { field: "client", label: "Client" },
  { field: "totalAmount", label: "Total" },
  { field: "issueDate", label: "Issue Date" },
  { field: "dueDate", label: "Due Date" },
  { field: "createdAt", label: "Created" },
];

export default function InvoiceTable() {
  const {
    paginated,
    filtered,
    loading,
    error,
    summaryStats,
    toasts,
    removeToast,
    addToast,
    filters,
    setFilters,
    sortField,
    sortDir,
    toggleSort,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    totalPages,
    viewingInvoice,
    setViewingInvoice,
    deletingId,
    setDeletingId,
    updatingIds,
    handleStatusChange,
    handleDeleteConfirm,
    handleDuplicate,
    handleExportCSV,
  } = useInvoices();

  const [pdfPreviewInvoice, setPdfPreviewInvoice] = useState<Invoice | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleExportPDF = async (invoice: Invoice) => {
    if (downloadingId) return;
    setDownloadingId(invoice.id);
    addToast("info", `Generating PDF for invoice ${invoice.invoiceNumber}…`);
    try {
      await downloadInvoicePDF(invoice);
      addToast("success", `Invoice ${invoice.invoiceNumber} downloaded as PDF`);
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Failed to generate PDF");
    } finally {
      setDownloadingId(null);
    }
  };

  const handlePrintInvoice = (invoice: Invoice) => {
    setPdfPreviewInvoice(invoice);
    // print will be triggered after preview renders
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <span className="text-slate-600 ml-1">↕</span>;
    return <span className="text-blue-400 ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <>
      {/* Summary stats */}
      <InvoiceSummary stats={summaryStats} />

      {/* Top actions */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h2 className="text-xl font-semibold text-white">All Invoices</h2>
        <div className="flex gap-2">
          <button
            onClick={handleExportCSV}
            className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-xl text-white text-sm transition"
            title="Export CSV"
          >
            📥 Export CSV
          </button>

        </div>
      </div>

      {/* Search & Filters */}
      <InvoiceSearch filters={filters} onChange={setFilters} />

      {/* Error state */}
      {error && (
        <div className="bg-rose-900/20 border border-rose-500/30 text-rose-300 p-4 rounded-xl mb-6 text-sm flex items-center gap-3">
          <span>⚠</span>
          <span>{error}</span>
          <button
            onClick={() => window.location.reload()}
            className="ml-auto text-rose-400 underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-[#071028] rounded-3xl border border-slate-800 shadow-xl overflow-x-auto">
        <table className="w-full text-sm min-w-[1200px]">
          <thead>
            <tr className="border-b border-slate-800 text-left">
              {SORT_COLS.map(({ field, label }) => (
                <th
                  key={field}
                  onClick={() => toggleSort(field)}
                  className="py-4 px-4 text-slate-400 font-medium cursor-pointer hover:text-white transition whitespace-nowrap select-none"
                >
                  {label}
                  <SortIcon field={field} />
                </th>
              ))}
              <th className="py-4 px-4 text-slate-400 font-medium">Email</th>
              <th className="py-4 px-4 text-slate-400 font-medium">Company</th>
              <th className="py-4 px-4 text-slate-400 font-medium">Status</th>
              <th className="py-4 px-4 text-slate-400 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              // Skeleton
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-900">
                  {Array.from({ length: 10 }).map((_, j) => (
                    <td key={j} className="py-4 px-4">
                      <div className="h-4 bg-slate-800 rounded animate-pulse w-24" />
                    </td>
                  ))}
                </tr>
              ))
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-16 text-center text-slate-400">
                  {filtered.length === 0 && !loading ? (
                    <div>
                      <p className="text-lg mb-2">No invoices found</p>
                      <Link
                        href="/invoices/create"
                        className="text-blue-400 underline text-sm"
                      >
                        Create your first invoice
                      </Link>
                    </div>
                  ) : (
                    "No invoices match your filters"
                  )}
                </td>
              </tr>
            ) : (
              paginated.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-slate-900 hover:bg-slate-800/20 transition"
                >
                  <td className="py-3.5 px-4 font-mono text-blue-300 whitespace-nowrap">
                    {invoice.invoiceNumber}
                  </td>
                  <td className="py-3.5 px-4 text-white font-medium whitespace-nowrap">
                    {invoice.client}
                  </td>
                  <td className="py-3.5 px-4 text-emerald-400 font-semibold whitespace-nowrap">
                    {formatCurrency(invoice.totalAmount)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                    {formatDate(invoice.issueDate)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                    {formatDate(invoice.dueDate)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                    {formatDate(invoice.createdAt)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap max-w-[160px] truncate">
                    {invoice.email || "—"}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap max-w-[140px] truncate">
                    {invoice.company || "—"}
                  </td>
                  <td className="py-3.5 px-4">
                    <InvoiceStatusSelect
                      value={invoice.status}
                      disabled={updatingIds.has(invoice.id)}
                      onChange={(s) => handleStatusChange(invoice.id, s)}
                    />
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setViewingInvoice(invoice)}
                        className="bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-blue-300 hover:text-white px-2.5 py-1.5 rounded-lg text-xs transition"
                      >
                        View
                      </button>
                      <InvoiceActions
                        invoice={invoice}
                        onView={() => setViewingInvoice(invoice)}
                        onDelete={() => setDeletingId(invoice.id)}
                        onDuplicate={() => handleDuplicate(invoice)}
                        onStatusChange={(s) => handleStatusChange(invoice.id, s)}
                        onExportPDF={() => handleExportPDF(invoice)}
                        onPrint={() => handlePrintInvoice(invoice)}
                        isUpdating={updatingIds.has(invoice.id)}
                        isDownloadingPDF={downloadingId === invoice.id}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>

          {!loading && paginated.length > 0 && (
            <tfoot>
              <tr className="border-t border-slate-800">
                <td colSpan={2} className="px-4 py-3 text-slate-400 text-sm">
                  {filtered.length} invoice{filtered.length !== 1 ? "s" : ""}
                </td>
                <td className="px-4 py-3 text-white font-bold">
                  {formatCurrency(filtered.reduce((s, i) => s + i.totalAmount, 0))}
                </td>
                <td colSpan={7} />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Pagination */}
      <InvoicePagination
        page={page}
        totalPages={totalPages}
        rowsPerPage={rowsPerPage}
        totalFiltered={filtered.length}
        onPageChange={setPage}
        onRowsPerPageChange={setRowsPerPage}
      />

      {/* View Modal */}
      {viewingInvoice && (
        <InvoiceViewModal
          invoice={viewingInvoice}
          onClose={() => setViewingInvoice(null)}
          onStatusChange={handleStatusChange}
          onDelete={(id) => {
            setDeletingId(id);
            setViewingInvoice(null);
          }}
          isUpdating={updatingIds.has(viewingInvoice.id)}
        />
      )}

      {/* Delete Modal */}
      <DeleteInvoiceModal
        open={!!deletingId}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingId(null)}
      />

      {/* PDF Preview (for download/print from actions) */}
      {pdfPreviewInvoice && (
        <InvoicePreview
          open={true}
          onClose={() => setPdfPreviewInvoice(null)}
          customerName={pdfPreviewInvoice.client}
          invoiceNumber={pdfPreviewInvoice.invoiceNumber}
          invoiceDate={pdfPreviewInvoice.issueDate}
          dueDate={pdfPreviewInvoice.dueDate}
          status={pdfPreviewInvoice.status}
          notes={pdfPreviewInvoice.notes}
          sellerDetails={pdfPreviewInvoice.sellerDetails ?? {
            businessName: "DIGITAL EXPANSION",
            contactName: "",
            email: "",
            phone: "",
            gstNumber: "",
            panNumber: "",
            address: "",
            city: "",
            state: "",
            postalCode: "",
          }}
          customerDetails={pdfPreviewInvoice.customerDetails ?? {
            customerName: pdfPreviewInvoice.client,
            companyName: pdfPreviewInvoice.company,
            email: pdfPreviewInvoice.email,
            phone: "",
            gstNumber: "",
            panNumber: "",
            address: "",
            city: "",
            state: "",
            postalCode: "",
          }}
          items={pdfPreviewInvoice.items.map((item) => ({
            description: item.description,
            qty: item.quantity,
            rate: item.unitPrice,
            gstRate: item.gstRate,
          }))}
        />
      )}

      {/* Toasts */}
      <InvoiceToast toasts={toasts} onRemove={removeToast} />
    </>
  );
}