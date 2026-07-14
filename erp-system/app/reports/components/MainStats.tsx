import { ReportStats } from "../types";

export default function MainStats({ stats }: { stats: ReportStats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
        <p className="text-slate-400">Revenue</p>
        <h2 className="text-5xl font-bold text-green-400 mt-2">
          ₹{stats.revenue.toLocaleString()}
        </h2>
      </div>

      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
        <p className="text-slate-400">Expenses</p>
        <h2 className="text-5xl font-bold text-red-400 mt-2">
          ₹{stats.expenses.toLocaleString()}
        </h2>
      </div>

      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6">
        <p className="text-slate-400">Profit</p>
        <h2 className="text-5xl font-bold text-blue-400 mt-2">
          ₹{stats.profit.toLocaleString()}
        </h2>
      </div>
    </div>
  );
}
