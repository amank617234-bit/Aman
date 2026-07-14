"use client";

import type { InvoiceStatus } from "../types/invoice";
import { STATUS_LABELS, STATUS_STYLES } from "../constants/invoiceStatus";

interface Props {
  status: InvoiceStatus;
}

export default function InvoiceStatusBadge({ status }: Props) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${
        STATUS_STYLES[status] ?? "bg-slate-500/10 text-slate-400 border-slate-500/30"
      }`}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
