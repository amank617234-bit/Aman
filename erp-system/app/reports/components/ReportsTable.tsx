export default function ReportsTable({ generateReport }: { generateReport: () => void }) {
  return (
    <div className="bg-[#071028] border border-slate-800 rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-semibold">Reports</h2>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="text-left p-4">Report Name</th>
            <th className="text-left p-4">Generated</th>
            <th className="text-left p-4">Status</th>
            <th className="text-left p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="p-4">ERP Business Report</td>
            <td className="p-4">{new Date().toLocaleDateString()}</td>
            <td className="p-4">
              <span className="bg-green-600 px-3 py-1 rounded-full text-sm">
                Ready
              </span>
            </td>
            <td className="p-4">
              <button
                onClick={generateReport}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Download
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
