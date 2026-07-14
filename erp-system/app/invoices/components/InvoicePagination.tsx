"use client";

import { ROWS_PER_PAGE_OPTIONS } from "../constants/invoiceStatus";

interface Props {
  page: number;
  totalPages: number;
  rowsPerPage: number;
  totalFiltered: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rows: number) => void;
}

export default function InvoicePagination({
  page,
  totalPages,
  rowsPerPage,
  totalFiltered,
  onPageChange,
  onRowsPerPageChange,
}: Props) {
  const start = (page - 1) * rowsPerPage + 1;
  const end = Math.min(page * rowsPerPage, totalFiltered);

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-4 border-t border-slate-800">
      <div className="flex items-center gap-3">
        <span className="text-slate-400 text-sm">Rows per page:</span>
        <select
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
          className="bg-slate-900 border border-slate-700 text-white px-2 py-1.5 rounded-lg text-sm"
        >
          {ROWS_PER_PAGE_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <span className="text-slate-400 text-sm">
          {totalFiltered > 0 ? `${start}–${end} of ${totalFiltered}` : "0 results"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          className="px-2 py-1.5 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-800 transition"
          title="First page"
        >
          «
        </button>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-1.5 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-800 transition"
        >
          Previous
        </button>

        <span className="text-slate-300 text-sm px-2">
          {page} / {totalPages}
        </span>

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-1.5 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-800 transition"
        >
          Next
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
          className="px-2 py-1.5 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white disabled:opacity-40 hover:bg-slate-800 transition"
          title="Last page"
        >
          »
        </button>
      </div>
    </div>
  );
}
