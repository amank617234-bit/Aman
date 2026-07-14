export default function RecentActivity({ recentCustomers }: { recentCustomers: any[] }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-lg font-semibold mb-4">
        Recent Activity
      </h2>

      <div className="space-y-3">
        <div className="space-y-3">
          {recentCustomers.map((customer) => (
            <div
              key={customer.id}
              className="border-b border-slate-800 pb-2"
            >
              <p className="text-white">
                {customer.name}
              </p>

              <p className="text-xs text-slate-500">
                New customer added
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
