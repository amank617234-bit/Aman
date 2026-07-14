"use client";

import type { InvoiceSummaryStats } from "../types/invoice";
import { formatCurrency } from "../utils/calculations";

interface Props {
  stats: InvoiceSummaryStats;
}

const cards = [
  { key: "total", label: "Total Invoices", amountKey: "totalRevenue", color: "text-blue-400", bg: "from-blue-500 to-cyan-500", icon: "🧾" },
  { key: "paid", label: "Paid", amountKey: "paidAmount", color: "text-emerald-400", bg: "from-emerald-500 to-green-500", icon: "✅" },
  { key: "pending", label: "Pending", amountKey: "pendingAmount", color: "text-yellow-400", bg: "from-yellow-500 to-orange-500", icon: "⏳" },
  { key: "overdue", label: "Overdue", amountKey: "overdueAmount", color: "text-rose-400", bg: "from-rose-500 to-red-500", icon: "⚠️" },
  { key: "draft", label: "Draft", amountKey: "draftAmount", color: "text-slate-400", bg: "from-slate-500 to-gray-500", icon: "📝" },
  { key: "cancelled", label: "Cancelled", amountKey: "cancelledAmount", color: "text-red-400", bg: "from-red-600 to-rose-600", icon: "🚫" },
] as const;

export default function InvoiceSummary({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      {cards.map(({ key, label, amountKey, color, bg, icon }) => (
        <div
          key={key}
          className="relative overflow-hidden bg-[#071028] border border-slate-800 rounded-2xl p-5 shadow-xl"
        >
          <div
            className={`absolute top-0 right-0 h-24 w-24 bg-gradient-to-br ${bg} opacity-10 blur-2xl`}
          />
          <div className="relative">
            <div className="text-2xl mb-2">{icon}</div>
            <p className="text-slate-400 text-xs uppercase tracking-wider">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>
              {stats[key as keyof InvoiceSummaryStats]}
            </p>
            <p className="text-slate-400 text-xs mt-1">
              {formatCurrency(stats[amountKey as keyof InvoiceSummaryStats] as number)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}