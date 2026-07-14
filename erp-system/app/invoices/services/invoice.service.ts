import type { Invoice, InvoiceStatus } from "../types/invoice";

// ─── Fetch all invoices ───────────────────────────────────────────────────────

export async function fetchInvoices(): Promise<Invoice[]> {
  const res = await fetch("/api/invoices");
  if (!res.ok) throw new Error("Failed to fetch invoices");
  return res.json();
}

// ─── Fetch single invoice ─────────────────────────────────────────────────────

export async function fetchInvoiceById(id: string): Promise<Invoice> {
  const res = await fetch(`/api/invoices/${id}`);
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to fetch invoice");
  }
  return res.json();
}

// ─── Create invoice ───────────────────────────────────────────────────────────

export async function createInvoice(payload: object): Promise<Invoice> {
  const res = await fetch("/api/invoices", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Failed to create invoice");
  }
  return data.invoice;
}

// ─── Update invoice (full edit) ───────────────────────────────────────────────

export async function updateInvoice(
  id: string,
  payload: object
): Promise<Invoice> {
  const res = await fetch(`/api/invoices/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Failed to update invoice");
  }
  return data.invoice;
}

// ─── Update status ────────────────────────────────────────────────────────────

export async function updateInvoiceStatus(
  id: string,
  status: InvoiceStatus
): Promise<void> {
  const res = await fetch(`/api/invoices/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to update status");
  }
}

// ─── Delete invoice ───────────────────────────────────────────────────────────

export async function deleteInvoice(id: string): Promise<void> {
  const res = await fetch(`/api/invoices/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to delete invoice");
  }
}

// ─── Duplicate invoice ────────────────────────────────────────────────────────

export async function duplicateInvoice(invoice: Invoice): Promise<Invoice> {
  const payload = {
    invoiceDate: new Date().toISOString().slice(0, 10),
    dueDate: invoice.dueDate,
    status: "DRAFT",
    penaltyAmount: 0,
    subtotal: invoice.amount,
    taxAmount: invoice.taxAmount,
    totalAmount: invoice.totalAmount,
    notes: invoice.notes,
    terms: invoice.terms,
    sellerDetails: invoice.sellerDetails ?? {},
    customerDetails: {
      customerName: invoice.client,
      companyName: invoice.company,
      email: invoice.email,
    },
    items: invoice.items.map((item) => ({
      description: item.description,
      qty: item.quantity,
      rate: item.unitPrice,
      gstRate: item.gstRate,
    })),
  };

  return createInvoice(payload);
}

// ─── Export CSV ───────────────────────────────────────────────────────────────

export function exportInvoicesCSV(invoices: Invoice[]): void {
  const headers = [
    "Invoice Number",
    "Client",
    "Email",
    "Company",
    "Subtotal",
    "Tax",
    "Total",
    "Status",
    "Payment Method",
    "Issue Date",
    "Due Date",
    "Created At",
  ];

  const rows = invoices.map((inv) => [
    inv.invoiceNumber,
    inv.client,
    inv.email,
    inv.company,
    inv.amount.toFixed(2),
    inv.taxAmount.toFixed(2),
    inv.totalAmount.toFixed(2),
    inv.status,
    inv.paymentMethod,
    inv.issueDate,
    inv.dueDate,
    inv.createdAt,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Invoices-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
