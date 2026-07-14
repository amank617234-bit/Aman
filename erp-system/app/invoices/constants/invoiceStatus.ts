import type { InvoiceStatus } from "../types/invoice";

export const INVOICE_STATUSES: InvoiceStatus[] = [
  "DRAFT",
  "SENT",
  "VIEWED",
  "PAID",
  "PARTIALLY_PAID",
  "OVERDUE",
  "CANCELLED",
];

export const STATUS_LABELS: Record<InvoiceStatus, string> = {
  DRAFT: "Draft",
  SENT: "Sent",
  VIEWED: "Viewed",
  PAID: "Paid",
  PARTIALLY_PAID: "Partially Paid",
  OVERDUE: "Overdue",
  CANCELLED: "Cancelled",
};

export const STATUS_STYLES: Record<InvoiceStatus, string> = {
  DRAFT: "bg-slate-500/10 text-slate-400 border-slate-500/30",
  SENT: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  VIEWED: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  PAID: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  PARTIALLY_PAID: "bg-teal-500/10 text-teal-400 border-teal-500/30",
  OVERDUE: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  CANCELLED: "bg-red-500/10 text-red-400 border-red-500/30",
};

export const PAYMENT_METHODS = [
  "Bank Transfer",
  "Cash",
  "UPI",
  "Credit Card",
  "Debit Card",
  "Cheque",
  "Online",
  "Other",
];

export const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100];
