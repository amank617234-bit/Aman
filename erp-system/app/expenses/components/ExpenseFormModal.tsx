import { FormEvent } from "react";

type ExpenseFormModalProps = {
  showModal: boolean;
  isViewMode: boolean;
  editingIndex: number | null;
  closeModal: () => void;
  handleAddExpense: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  title: string;
  setTitle: (val: string) => void;
  amount: string;
  setAmount: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  categories: string[];
  customCategory: string;
  setCustomCategory: (val: string) => void;
  date: string;
  setDate: (val: string) => void;
  description: string;
  setDescription: (val: string) => void;
};

export default function ExpenseFormModal({
  showModal,
  isViewMode,
  editingIndex,
  closeModal,
  handleAddExpense,
  title,
  setTitle,
  amount,
  setAmount,
  category,
  setCategory,
  categories,
  customCategory,
  setCustomCategory,
  date,
  setDate,
  description,
  setDescription,
}: ExpenseFormModalProps) {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {isViewMode ? "View Expense" : editingIndex !== null ? "Edit Expense" : "Add Expense"}
          </h2>
          <button onClick={closeModal} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>
        <form onSubmit={handleAddExpense} className="space-y-4">
          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isViewMode}
            className="w-full bg-[#020817] border border-slate-700 rounded-xl px-4 py-3 text-white disabled:opacity-50"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={isViewMode}
            className="w-full bg-[#020817] border border-slate-700 rounded-xl px-4 py-3 text-white disabled:opacity-50"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={isViewMode}
            className="w-full bg-[#020817] border border-slate-700 rounded-xl px-4 py-3 text-white disabled:opacity-50"
          >
            {categories.map((categoryOption) => (
              <option key={categoryOption} value={categoryOption}>
                {categoryOption}
              </option>
            ))}
            <option value="__new__">➕ Add New Category</option>
          </select>

          {category === "__new__" && (
            <input
              type="text"
              placeholder="Enter category name"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="w-full bg-[#020817] border border-slate-700 rounded-xl px-4 py-3 text-white mt-3"
            />
          )}

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            disabled={isViewMode}
            className="w-full bg-[#020817] border border-slate-700 rounded-xl px-4 py-3 text-white disabled:opacity-50"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            rows={3}
            disabled={isViewMode}
            className="w-full bg-[#020817] border border-slate-700 rounded-xl px-4 py-3 text-white disabled:opacity-50"
          />

          {!isViewMode && (
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl">
              Save Expense
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
