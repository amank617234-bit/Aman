import Link from "next/link";

export default function QuickActions() {
  return (
    <div className="mb-10">
      <h2 className="text-xl font-semibold mb-4">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link
          href="/customers"
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-blue-500 transition"
        >
          👥 Add Customer
        </Link>

        <Link
          href="/inventory/add"
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-purple-500 transition"
        >
          📦 Add Product
        </Link>

        <Link
          href="/invoices/create"
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-green-500 transition"
        >
          🧾 Create Invoice
        </Link>

        <Link
          href="/expenses"
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-red-500 transition"
        >
          💳 Add Expense
        </Link>
      </div>
    </div>
  );
}
