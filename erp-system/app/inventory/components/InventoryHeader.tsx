import Link from "next/link";

export default function InventoryHeader() {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent tracking-tight">
          Inventory Management
        </h1>
        <p className="text-slate-400 mt-2">
          Manage products and stock levels
        </p>
      </div>

      <Link
        href="/inventory/add"
        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-5 py-3 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-blue-500/25"
      >
        + Add Product
      </Link>
    </div>
  );
}
