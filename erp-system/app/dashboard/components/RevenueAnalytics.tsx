export default function RevenueAnalytics({ latestInvoices }: { latestInvoices: any[] }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-lg font-semibold mb-4">
        Revenue Analytics
      </h2>

      <div className="space-y-3">
        <div className="space-y-3">
          {latestInvoices.map((invoice) => (
            <div
              key={invoice.id}
              className="border-b border-slate-800 pb-2"
            >
              <p className="font-medium">
                {invoice.invoice_number}
              </p>

              <p className="text-sm text-slate-400">
                {invoice.customer?.name}
              </p>

              <p className="text-green-400">
                ₹{invoice.total_amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
