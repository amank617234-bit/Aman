// ─── Invoice Item ────────────────────────────────────────────────────────────

export interface InvoiceItemType {
  description: string;
  qty: number;
  rate: number;
  gstRate: number;
}

// ─── Seller / Customer Profile ───────────────────────────────────────────────

export interface SellerDetails {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  gstNumber: string;
  panNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface CustomerDetails {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  gstNumber: string;
  panNumber: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

// ─── Invoice (API response row) ───────────────────────────────────────────────

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  email: string;
  company: string;
  amount: number;          // subtotal
  taxAmount: number;
  totalAmount: number;
  status: InvoiceStatus;
  paymentMethod: string;
  issueDate: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  notes: string;
  terms: string;
  items: InvoiceLineItem[];
  sellerDetails?: SellerDetails;
  customerDetails?: CustomerDetails;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  gstRate: number;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
}

// ─── Status ───────────────────────────────────────────────────────────────────

export type InvoiceStatus =
  | "DRAFT"
  | "SENT"
  | "VIEWED"
  | "PAID"
  | "PARTIALLY_PAID"
  | "OVERDUE"
  | "CANCELLED";

// ─── Dashboard Summary ────────────────────────────────────────────────────────

export interface InvoiceSummaryStats {
  total: number;
  totalRevenue: number;
  paid: number;
  paidAmount: number;
  pending: number;
  pendingAmount: number;
  overdue: number;
  overdueAmount: number;
  cancelled: number;
  cancelledAmount: number;
  draft: number;
  draftAmount: number;
}

// ─── Filter / Sort State ─────────────────────────────────────────────────────

export type SortField = "invoiceNumber" | "client" | "totalAmount" | "issueDate" | "dueDate" | "createdAt";
export type SortDir = "asc" | "desc";

export interface InvoiceFilters {
  search: string;
  status: InvoiceStatus | "";
  paymentMethod: string;
  dateFrom: string;
  dateTo: string;
  amountMin: string;
  amountMax: string;
}

// ─── Toast ────────────────────────────────────────────────────────────────────

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}
