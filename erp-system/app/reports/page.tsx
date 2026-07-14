"use client";

import { useReports } from "./hooks/useReports";
import MainStats from "./components/MainStats";
import SecondaryStats from "./components/SecondaryStats";
import ReportsTable from "./components/ReportsTable";

export default function ReportsPage() {
  const { stats, loading, generateReport } = useReports();

  if (loading) {
    return (
      <div className="p-8 text-white">
        Loading Reports...
      </div>
    );
  }

  return (
    <div className="p-8 text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-bold">
            Reports Dashboard
          </h1>
          <p className="text-slate-400 mt-2">
            Business Analytics & Reports
          </p>
        </div>

        <button
          onClick={generateReport}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-medium transition-all"
        >
          Generate Report
        </button>
      </div>

      <MainStats stats={stats} />
      <SecondaryStats stats={stats} />
      <ReportsTable generateReport={generateReport} />
    </div>
  );
}