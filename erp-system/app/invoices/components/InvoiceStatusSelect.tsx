"use client";

import type { InvoiceStatus } from "../types/invoice";
import { INVOICE_STATUSES, STATUS_LABELS, STATUS_STYLES } from "../constants/invoiceStatus";

interface Props {
  value: InvoiceStatus;
  disabled?: boolean;
  onChange: (status: InvoiceStatus) => void;
}

export default function InvoiceStatusSelect({ value, disabled = false, onChange }: Props) {
  return (
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value as InvoiceStatus)}
      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border bg-transparent cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
        STATUS_STYLES[value] ?? "bg-transparent text-white border-slate-600"
      }`}
    >
      {INVOICE_STATUSES.map((s) => (
        <option key={s} value={s} className="bg-slate-900 text-white">
          {STATUS_LABELS[s]}
        </option>
      ))}
    </select>
  );
}
