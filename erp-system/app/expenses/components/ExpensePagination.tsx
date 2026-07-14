import { ExpenseItem } from "../types";

type ExpensePaginationProps = {
  filteredExpenses: ExpenseItem[];
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
};

export default function ExpensePagination({
  filteredExpenses,
  currentPage,
  setCurrentPage,
}: ExpensePaginationProps) {
  if (filteredExpenses.length <= 10) return null;

  return (
    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-800">
      <button
        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        disabled={currentPage === 1}
        className="bg-blue-600 disabled:opacity-50 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        Previous
      </button>
      <span className="text-gray-400">
        Page {currentPage} of {Math.ceil(filteredExpenses.length / 10)}
      </span>
      <button
        onClick={() => setCurrentPage((p) => Math.min(Math.ceil(filteredExpenses.length / 10), p + 1))}
        disabled={currentPage === Math.ceil(filteredExpenses.length / 10)}
        className="bg-blue-600 disabled:opacity-50 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        Next
      </button>
    </div>
  );
}
