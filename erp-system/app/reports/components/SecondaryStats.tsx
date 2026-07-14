import { ReportStats } from "../types";

export default function SecondaryStats({ stats }: { stats: ReportStats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
        <p className="text-slate-400">Total Invoices</p>
        <h2 className="text-4xl font-bold mt-2">
          {stats.invoices}
        </h2>
      </div>

      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
        <p className="text-slate-400">Total Customers</p>
        <h2 className="text-4xl font-bold mt-2">
          {stats.customers}
        </h2>
      </div>

      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
        <p className="text-slate-400">Inventory Items</p>
        <h2 className="text-4xl font-bold mt-2">
          {stats.inventory}
        </h2>
      </div>
    </div>
  );
}
