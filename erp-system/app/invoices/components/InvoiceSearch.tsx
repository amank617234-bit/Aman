"use client";

import { useCallback } from "react";
import type { InvoiceFilters as FiltersType } from "../types/invoice";
import { INVOICE_STATUSES, STATUS_LABELS, PAYMENT_METHODS } from "../constants/invoiceStatus";

interface Props {
  filters: FiltersType;
  onChange: (filters: FiltersType) => void;
}

export default function InvoiceSearch({ filters, onChange }: Props) {
  const set = useCallback(
    (key: keyof FiltersType, value: string) => {
      onChange({ ...filters, [key]: value });
    },
    [filters, onChange]
  );

  const hasActiveFilters =
    filters.status ||
    filters.paymentMethod ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.amountMin ||
    filters.amountMax;

  const reset = () =>
    onChange({
      search: "",
      status: "",
      paymentMethod: "",
      dateFrom: "",
      dateTo: "",
      amountMin: "",
      amountMax: "",
    });

  return (
    <div className="space-y-3 mb-6">
      <input
        type="text"
        placeholder="Search by invoice #, client, email or company…"
        value={filters.search}
        onChange={(e) => set("search", e.target.value)}
        className="w-full bg-[#071028] border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-blue-500 transition"
      />

      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Status</label>
          <select
            value={filters.status}
            onChange={(e) => set("status", e.target.value)}
            className="bg-[#071028] border border-slate-700 text-white px-3 py-2 rounded-xl text-sm outline-none"
          >
            <option value="">All Statuses</option>
            {INVOICE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Payment Method</label>
          <select
            value={filters.paymentMethod}
            onChange={(e) => set("paymentMethod", e.target.value)}
            className="bg-[#071028] border border-slate-700 text-white px-3 py-2 rounded-xl text-sm outline-none"
          >
            <option value="">All Methods</option>
            {PAYMENT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">From Date</label>
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => set("dateFrom", e.target.value)}
            className="bg-[#071028] border border-slate-700 text-white px-3 py-2 rounded-xl text-sm outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">To Date</label>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => set("dateTo", e.target.value)}
            className="bg-[#071028] border border-slate-700 text-white px-3 py-2 rounded-xl text-sm outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Min Amount (₹)</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={filters.amountMin}
            onChange={(e) => set("amountMin", e.target.value)}
            className="bg-[#071028] border border-slate-700 text-white px-3 py-2 rounded-xl text-sm outline-none w-28"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-400">Max Amount (₹)</label>
          <input
            type="number"
            min="0"
            placeholder="∞"
            value={filters.amountMax}
            onChange={(e) => set("amountMax", e.target.value)}
            className="bg-[#071028] border border-slate-700 text-white px-3 py-2 rounded-xl text-sm outline-none w-28"
          />
        </div>

        {hasActiveFilters && (
          <button
            onClick={reset}
            className="self-end px-4 py-2 rounded-xl text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-slate-700"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
