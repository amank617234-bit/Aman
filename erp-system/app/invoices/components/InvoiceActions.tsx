"use client";

import { useState, useRef, useEffect } from "react";
import type { Invoice, InvoiceStatus } from "../types/invoice";
import { STATUS_LABELS } from "../constants/invoiceStatus";

interface Props {
  invoice: Invoice;
  onView: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onStatusChange: (status: InvoiceStatus) => void;
  onExportPDF: () => void;
  onPrint: () => void;
  isUpdating: boolean;
  isDownloadingPDF?: boolean;
}

const QUICK_STATUSES: InvoiceStatus[] = ["PAID", "SENT", "OVERDUE", "CANCELLED", "DRAFT"];

export default function InvoiceActions({
  invoice,
  onView,
  onDelete,
  onDuplicate,
  onStatusChange,
  onExportPDF,
  onPrint,
  isUpdating,
  isDownloadingPDF = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-1.5 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white transition"
        disabled={isUpdating}
        title="Actions"
      >
        {isUpdating ? "⟳" : "⋯"}
      </button>

      {open && (
        <div className="absolute right-0 mt-1 w-52 bg-[#071028] border border-slate-700 rounded-2xl shadow-2xl z-40 overflow-hidden">
          <div className="py-1">
            <button
              onClick={() => { onView(); setOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 transition"
            >
              👁 View Invoice
            </button>

            <button
              onClick={() => { window.location.href = `/invoices/create?editId=${invoice.id}`; setOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 transition"
            >
              ✏️ Edit Invoice
            </button>

            <button
              onClick={() => { onDuplicate(); setOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 transition"
            >
              📋 Duplicate
            </button>

            <hr className="border-slate-700 my-1" />

            <div className="px-4 py-1">
              <p className="text-xs text-slate-500 mb-1">Change Status</p>
              <div className="flex flex-wrap gap-1">
                {QUICK_STATUSES.filter((s) => s !== invoice.status).map((s) => (
                  <button
                    key={s}
                    onClick={() => { onStatusChange(s); setOpen(false); }}
                    className="text-xs px-2 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white transition"
                  >
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-slate-700 my-1" />

            <button
              onClick={() => { if (!isDownloadingPDF) { onExportPDF(); setOpen(false); } }}
              disabled={isDownloadingPDF}
              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloadingPDF ? "⏳ Generating PDF…" : "📄 Download PDF"}
            </button>

            <button
              onClick={() => { onPrint(); setOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 transition"
            >
              🖨️ Print
            </button>

            <hr className="border-slate-700 my-1" />

            <button
              onClick={() => { onDelete(); setOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-900/30 transition"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
