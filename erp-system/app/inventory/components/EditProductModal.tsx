import React from "react";
import { InventoryItem, Category, Supplier } from "../types";

interface EditProductModalProps {
  selectedItem: InventoryItem;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  categories: Category[];
  suppliers: Supplier[];
  editName: string;
  setEditName: (val: string) => void;
  editStock: string;
  setEditStock: (val: string) => void;
  editPrice: string;
  setEditPrice: (val: string) => void;
  editCostPrice: string;
  setEditCostPrice: (val: string) => void;
  editCategoryId: string;
  setEditCategoryId: (val: string) => void;
  editSupplierId: string;
  setEditSupplierId: (val: string) => void;
  editStatus: string;
  setEditStatus: (val: string) => void;
  saving: boolean;
  editError: string | null;
}

export default function EditProductModal({
  selectedItem,
  isOpen,
  onClose,
  onSubmit,
  categories,
  suppliers,
  editName,
  setEditName,
  editStock,
  setEditStock,
  editPrice,
  setEditPrice,
  editCostPrice,
  setEditCostPrice,
  editCategoryId,
  setEditCategoryId,
  editSupplierId,
  setEditSupplierId,
  editStatus,
  setEditStatus,
  saving,
  editError,
}: EditProductModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-[#071028]/95 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 md:p-8 max-w-xl w-full relative shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-extrabold bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent tracking-tight">
              Edit Product Details
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Update stock levels, price, and status for this product.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {editError && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6 text-xs flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <span>{editError}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Editable Fields Section */}
          <div className="bg-[#0b1633]/50 border border-blue-500/10 rounded-2xl p-4 md:p-6 space-y-4">
            <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-2">Editable Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col md:col-span-2">
                <label className="text-slate-300 text-xs font-semibold mb-2">Product Name *</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-slate-300 text-xs font-semibold mb-2">Stock (Quantity Available) *</label>
                <input
                  type="number"
                  min="0"
                  value={editStock}
                  onChange={(e) => setEditStock(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-slate-300 text-xs font-semibold mb-2">Status *</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200 cursor-pointer"
                  required
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE</option>
                  <option value="DISCONTINUED">DISCONTINUED</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-slate-300 text-xs font-semibold mb-2">Cost Price (₹) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={editCostPrice}
                  onChange={(e) => setEditCostPrice(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-slate-300 text-xs font-semibold mb-2">Selling Price (₹) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-slate-300 text-xs font-semibold mb-2">Category</label>
                <select
                  value={editCategoryId}
                  onChange={(e) => setEditCategoryId(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200 cursor-pointer"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-slate-300 text-xs font-semibold mb-2">Supplier</label>
                <select
                  value={editSupplierId}
                  onChange={(e) => setEditSupplierId(e.target.value)}
                  className="bg-[#020817] border border-slate-800 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none transition-all duration-200 cursor-pointer"
                >
                  <option value="">Select Supplier</option>
                  {suppliers.map((sup) => (
                    <option key={sup.id} value={sup.id}>
                      {sup.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Read Only Fields Section */}
          <div className="bg-[#0c1836]/20 border border-slate-800/80 rounded-2xl p-4 md:p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Read-Only Details</h3>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs md:text-sm">
              <div>
                <span className="text-slate-500 block mb-0.5">Product ID</span>
                <span className="text-slate-300 font-mono">{selectedItem.product.id}</span>
              </div>
              <div>
                <span className="text-slate-500 block mb-0.5">SKU</span>
                <span className="text-slate-300 font-mono">{selectedItem.product.sku}</span>
              </div>
              {selectedItem.product.description && (
                <div className="col-span-2">
                  <span className="text-slate-500 block mb-0.5">Description</span>
                  <span className="text-slate-400 text-xs block bg-slate-950/30 p-2.5 rounded-lg border border-slate-800/50">{selectedItem.product.description}</span>
                </div>
              )}
              <div>
                <span className="text-slate-500 block mb-0.5">Unit of Measure</span>
                <span className="text-slate-300">
                  {selectedItem.product.unitofmeasure 
                    ? `${selectedItem.product.unitofmeasure.name} (${selectedItem.product.unitofmeasure.symbol})`
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="bg-transparent hover:bg-slate-800 text-slate-400 hover:text-white px-5 py-2.5 rounded-xl font-semibold transition border border-slate-800 hover:border-slate-700 disabled:opacity-50 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg hover:shadow-blue-500/20 disabled:opacity-50 flex items-center justify-center gap-2 min-w-[100px] text-sm"
            >
              {saving ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
