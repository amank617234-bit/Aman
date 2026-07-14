"use client";

import Link from "next/link";
import { useSuppliers } from "./hooks/useSuppliers";
import SupplierTable from "./components/SupplierTable";

export default function SuppliersPage() {
  const {
    suppliers,
    loading,
    error,
    editingSupplierId,
    setEditingSupplierId,
    handleStatusChange,
    handleDeleteClick
  } = useSuppliers();

  return (
    <div className="p-8 text-white relative min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent tracking-tight">
            Supplier Management
          </h1>
          <p className="text-slate-400 mt-2">
            View and manage your product suppliers
          </p>
        </div>

        <Link
          href="/inventory/suppliers/add"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-5 py-3 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-blue-500/25"
        >
          + Add Supplier
        </Link>
      </div>

      {/* Inventory Tabs */}
      <div className="flex gap-2 p-1.5 bg-[#071028]/60 backdrop-blur-md border border-slate-800/80 rounded-2xl w-fit mb-8 shadow-inner">
        <Link
          href="/inventory"
          className="text-slate-400 hover:text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 hover:bg-slate-800/40 text-sm"
        >
          Products
        </Link>

        <Link
          href="/inventory/suppliers"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-md shadow-blue-500/10 text-sm"
        >
          Suppliers
        </Link>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6 text-sm flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span>{error}</span>
        </div>
      )}

      {/* Supplier Table */}
      <SupplierTable
        loading={loading}
        suppliers={suppliers}
        editingSupplierId={editingSupplierId}
        setEditingSupplierId={setEditingSupplierId}
        handleStatusChange={handleStatusChange}
        handleDeleteClick={handleDeleteClick}
      />
    </div>
  );
}