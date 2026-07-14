import type { InvoiceItemType } from "../types/invoice";

export function calcSubtotal(items: InvoiceItemType[]): number {
  return items.reduce((sum, item) => sum + item.qty * item.rate, 0);
}

export function calcTax(items: InvoiceItemType[]): number {
  return items.reduce(
    (sum, item) => sum + item.qty * item.rate * ((item.gstRate ?? 0) / 100),
    0
  );
}

export function calcTotal(
  items: InvoiceItemType[],
  penaltyAmount = 0
): number {
  return calcSubtotal(items) + calcTax(items) + penaltyAmount;
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}
