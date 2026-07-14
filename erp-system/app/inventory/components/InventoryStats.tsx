interface InventoryStatsProps {
  totalProducts: number;
  inStock: number;
  lowStock: number;
  outOfStock: number;
}

export default function InventoryStats({ totalProducts, inStock, lowStock, outOfStock }: InventoryStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="relative overflow-hidden bg-gradient-to-b from-[#091535]/80 to-[#071028]/80 border border-slate-800 hover:border-blue-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500/30 via-indigo-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <h3 className="text-slate-400 text-sm font-medium tracking-wide">
          Total Products
        </h3>
        <p className="text-3xl font-extrabold mt-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
          {totalProducts}
        </p>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-b from-[#091535]/80 to-[#071028]/80 border border-slate-800 hover:border-green-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-green-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <h3 className="text-slate-400 text-sm font-medium tracking-wide">
          In Stock
        </h3>
        <p className="text-3xl font-extrabold mt-2 bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
          {inStock}
        </p>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-b from-[#091535]/80 to-[#071028]/80 border border-slate-800 hover:border-yellow-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-yellow-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <h3 className="text-slate-400 text-sm font-medium tracking-wide">
          Low Stock
        </h3>
        <p className="text-3xl font-extrabold mt-2 bg-gradient-to-r from-yellow-400 to-amber-300 bg-clip-text text-transparent">
          {lowStock}
        </p>
      </div>

      <div className="relative overflow-hidden bg-gradient-to-b from-[#091535]/80 to-[#071028]/80 border border-slate-800 hover:border-red-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <h3 className="text-slate-400 text-sm font-medium tracking-wide">
          Out Of Stock
        </h3>
        <p className="text-3xl font-extrabold mt-2 bg-gradient-to-r from-red-400 to-rose-300 bg-clip-text text-transparent">
          {outOfStock}
        </p>
      </div>
    </div>
  );
}
