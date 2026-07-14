import { ExpenseItem } from "../types";

type ExpenseTableProps = {
  paginatedExpenses: ExpenseItem[];
  setIsViewMode: (val: boolean) => void;
  setEditingIndex: (val: number | null) => void;
  setEditingId: (val: number | null) => void;
  setTitle: (val: string) => void;
  setAmount: (val: string) => void;
  setCategory: (val: string) => void;
  setDate: (val: string) => void;
  setDescription: (val: string) => void;
  setShowModal: (val: boolean) => void;
  setExpenseToDelete: (val: number | null) => void;
  setShowDeleteModal: (val: boolean) => void;
  handleViewExpense: (id: number) => void;
};

export default function ExpenseTable({
  paginatedExpenses,
  setIsViewMode,
  setEditingIndex,
  setEditingId,
  setTitle,
  setAmount,
  setCategory,
  setDate,
  setDescription,
  setShowModal,
  setExpenseToDelete,
  setShowDeleteModal,
  handleViewExpense,
}: ExpenseTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="text-left py-4 text-gray-400">Expense</th>
            <th className="text-left py-4 text-gray-400">Category</th>
            <th className="text-left py-4 text-gray-400">Amount</th>
            <th className="text-left py-4 text-gray-400">Date</th>
            <th className="text-left py-4 text-gray-400">Status</th>
            <th className="text-left py-4 text-gray-400">Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedExpenses.map((expense, index) => (
            <tr key={expense.id} className="border-b border-slate-800">
              <td className="py-4 text-white">{expense.title}</td>
              <td className="py-4 text-gray-300">{expense.category}</td>
              <td className="py-4 text-red-400">₹{expense.amount}</td>
              <td className="py-4 text-gray-300">{expense.date}</td>
              <td className="py-4">
                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  {expense.status}
                </span>
              </td>
              <td className="py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsViewMode(false);
                      setEditingIndex(index);
                      setEditingId(expense.id);
                      setTitle(expense.title);
                      setAmount(expense.amount.toString());
                      setCategory(expense.category);
                      setDate(expense.date);
                      setDescription(expense.notes || "");
                      setShowModal(true);
                    }}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setExpenseToDelete(expense.id);
                      setShowDeleteModal(true);
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                  {/* View Button */}
                  <button
                    onClick={() => handleViewExpense(expense.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg"
                  >
                    View
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
