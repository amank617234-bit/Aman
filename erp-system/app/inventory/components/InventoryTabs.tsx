import Link from "next/link";

export default function InventoryTabs() {
  return (
    <div className="flex gap-2 p-1.5 bg-[#071028]/60 backdrop-blur-md border border-slate-800/80 rounded-2xl w-fit mb-8 shadow-inner">
      <Link
        href="/inventory"
        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-md shadow-blue-500/10 text-sm"
      >
        Products
      </Link>
      <Link
        href="/inventory/suppliers"
        className="text-slate-400 hover:text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-200 hover:bg-slate-800/40 text-sm"
      >
        Suppliers
      </Link>
    </div>
  );
}
