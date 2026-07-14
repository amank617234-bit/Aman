import { InventoryItem } from "../types";

interface InventoryTableProps {
  loading: boolean;
  inventory: InventoryItem[];
  onEditClick: (item: InventoryItem) => void;
}

export default function InventoryTable({ loading, inventory, onEditClick }: InventoryTableProps) {
  return (
    <div className="bg-gradient-to-b from-[#071028]/80 to-[#040b1e]/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-800 bg-[#0c1938]/40">
            <th className="text-left p-4 text-slate-300 font-semibold">ID</th>
            <th className="text-left p-4 text-slate-300 font-semibold">Product</th>
            <th className="text-left p-4 text-slate-300 font-semibold">Category</th>
            <th className="text-left p-4 text-slate-300 font-semibold">Stock</th>
            <th className="text-left p-4 text-slate-300 font-semibold">Price</th>
            <th className="text-left p-4 text-slate-300 font-semibold">Status</th>
            <th className="text-right p-4 pr-8 text-slate-300 font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={7}
                className="text-center p-12 text-slate-400"
              >
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span>Loading products...</span>
                </div>
              </td>
            </tr>
          ) : inventory.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center p-12 text-slate-400">
                <p className="font-medium text-slate-300">No products found</p>
              </td>
            </tr>
          ) : (
            inventory.map((item) => {
              let status = "In Stock";

              if (item.quantity_available === 0) {
                status = "Out Of Stock";
              } else if (
                item.quantity_available <= 10
              ) {
                status = "Low Stock";
              }

              return (
                <tr
                  key={item.id}
                  className="border-b border-slate-800 hover:bg-[#0c1836]/40 transition duration-150"
                >
                  <td className="p-4 font-mono text-slate-400 text-sm">
                    {item.product.id}
                  </td>

                  <td className="p-4 font-medium text-white">
                    {item.product.name}
                  </td>

                  <td className="p-4 text-slate-300">
                    {item.product.category?.name ||
                      "N/A"}
                  </td>

                  <td className="p-4 text-slate-300">
                    {item.quantity_available}
                  </td>

                  <td className="p-4 text-slate-300">
                    ₹{item.product.selling_price.toLocaleString()}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        status === "In Stock"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : status === "Low Stock"
                          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {status}
                    </span>
                  </td>

                  <td className="p-4 text-right pr-8">
                    <button
                      onClick={() => onEditClick(item)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md hover:shadow-blue-500/15"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
