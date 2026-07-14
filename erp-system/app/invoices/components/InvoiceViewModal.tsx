"use client";

import { useState } from "react";
import type { Invoice, InvoiceStatus } from "../types/invoice";
import InvoiceStatusBadge from "./InvoiceStatusBadge";
import InvoiceStatusSelect from "./InvoiceStatusSelect";
import { formatCurrency, formatDate } from "../utils/calculations";
import InvoicePreview from "./InvoicePreview";

interface Props {
  invoice: Invoice;
  onClose: () => void;
  onStatusChange: (id: string, status: InvoiceStatus) => void;
  onDelete: (id: string) => void;
  isUpdating: boolean;
}

export default function InvoiceViewModal({
  invoice,
  onClose,
  onStatusChange,
  onDelete,
  isUpdating,
}: Props) {
  const [showPreview, setShowPreview] = useState(false);

  const rows = [
    { label: "Invoice Number", value: invoice.invoiceNumber },
    { label: "Client", value: invoice.client },
    { label: "Email", value: invoice.email || "—" },
    { label: "Company", value: invoice.company || "—" },
    { label: "Issue Date", value: formatDate(invoice.issueDate) },
    { label: "Due Date", value: formatDate(invoice.dueDate) },
    { label: "Payment Method", value: invoice.paymentMethod || "—" },
    { label: "Created By", value: invoice.createdBy || "—" },
    { label: "Created At", value: formatDate(invoice.createdAt) },
    { label: "Updated At", value: formatDate(invoice.updatedAt) },
  ];

  const customerDetails = invoice.customerDetails ?? {
    customerName: invoice.client,
    companyName: invoice.company,
    email: invoice.email,
    phone: "",
    gstNumber: "",
    panNumber: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  };

  const sellerDetails = invoice.sellerDetails ?? {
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
  };

  const previewItems = invoice.items.map((item) => ({
    description: item.description,
    qty: item.quantity,
    rate: item.unitPrice,
    gstRate: item.gstRate,
  }));

  return (
    <>
      <div className="fixed inset-0 bg-black/70 flex justify-center items-start z-50 p-4 overflow-y-auto">
        <div className="bg-[#071028] rounded-3xl w-full max-w-2xl border border-slate-700 shadow-2xl my-8">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <h2 className="text-xl text-white font-bold">Invoice Details</h2>
              <InvoiceStatusBadge status={invoice.status} />
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition text-xl"
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3">
              {rows.map((row) => (
                <div key={row.label} className="bg-[#020817] rounded-xl p-3">
                  <p className="text-slate-400 text-xs mb-1">{row.label}</p>
                  <p className="text-white text-sm font-medium">{row.value}</p>
                </div>
              ))}
            </div>

            {/* Amounts */}
            <div className="bg-[#020817] rounded-xl p-4 space-y-2">
              <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-3">Amounts</h3>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Subtotal</span>
                <span className="text-white">{formatCurrency(invoice.amount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Tax (GST)</span>
                <span className="text-white">{formatCurrency(invoice.taxAmount)}</span>
              </div>
              <hr className="border-slate-800" />
              <div className="flex justify-between font-bold">
                <span className="text-slate-300">Total</span>
                <span className="text-emerald-400 text-lg">{formatCurrency(invoice.totalAmount)}</span>
              </div>
            </div>

            {/* Line items */}
            {invoice.items.length > 0 && (
              <div>
                <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-3">Line Items</h3>
                <div className="space-y-2">
                  {invoice.items.map((item, i) => (
                    <div
                      key={i}
                      className="bg-[#020817] rounded-xl p-3 flex justify-between items-start gap-4"
                    >
                      <div>
                        <p className="text-white text-sm font-medium">{item.description || `Item ${i + 1}`}</p>
                        <p className="text-slate-400 text-xs mt-0.5">
                          {item.quantity} × {formatCurrency(item.unitPrice)} @ {item.gstRate}% GST
                        </p>
                      </div>
                      <p className="text-emerald-400 font-semibold text-sm whitespace-nowrap">
                        {formatCurrency(item.totalAmount)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {invoice.notes && (
              <div className="bg-[#020817] rounded-xl p-4">
                <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Notes</p>
                <p className="text-slate-300 text-sm">{invoice.notes}</p>
              </div>
            )}

            {/* Status update */}
            <div className="bg-[#020817] rounded-xl p-4">
              <p className="text-slate-400 text-xs mb-2">Update Status</p>
              <InvoiceStatusSelect
                value={invoice.status}
                disabled={isUpdating}
                onChange={(s) => onStatusChange(invoice.id, s)}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap gap-3 p-6 border-t border-slate-800">
            <button
              onClick={() => setShowPreview(true)}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-white text-sm font-medium transition"
            >
              📄 Preview & Download PDF
            </button>
            <button
              onClick={() => { window.location.href = `/invoices/create?editId=${invoice.id}`; }}
              className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-xl text-white text-sm font-medium transition"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => { onDelete(invoice.id); onClose(); }}
              className="bg-rose-600/20 hover:bg-rose-600 border border-rose-500/30 text-rose-300 hover:text-white px-4 py-2 rounded-xl text-sm transition ml-auto"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>

      {/* Invoice PDF Preview */}
      {showPreview && (
        <InvoicePreview
          open={showPreview}
          onClose={() => setShowPreview(false)}
          customerName={invoice.client}
          invoiceNumber={invoice.invoiceNumber}
          invoiceDate={invoice.issueDate}
          dueDate={invoice.dueDate}
          status={invoice.status}
          notes={invoice.notes}
          sellerDetails={sellerDetails}
          customerDetails={customerDetails}
          items={previewItems}
        />
      )}
    </>
  );
}
