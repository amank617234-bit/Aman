import {
  getDashboardStats,
  getRecentCustomers,
  getLatestInvoices,
} from "./services/dashboardService";

import DashboardStats from "./components/DashboardStats";
import QuickActions from "./components/QuickActions";
import RevenueAnalytics from "./components/RevenueAnalytics";
import RecentActivity from "./components/RecentActivity";

export default async function DashboardPage() {
  const [stats, recentCustomers, latestInvoices] = await Promise.all([
    getDashboardStats(),
    getRecentCustomers(),
    getLatestInvoices(),
  ]);

  return (
    <div className="min-h-screen bg-[#050816] text-white p-8">
      {/* Welcome Section */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold">Welcome Back 👋</h1>
        <p className="text-slate-400 mt-2">
          Here's what's happening in your business today.
        </p>
      </div>

      <DashboardStats stats={stats} />
      <QuickActions />

      {/* Analytics Placeholder */}
      <div className="grid lg:grid-cols-2 gap-6">
        <RevenueAnalytics latestInvoices={latestInvoices} />
        <RecentActivity recentCustomers={recentCustomers} />
      </div>
    </div>
  );
}