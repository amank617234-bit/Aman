import Sidebar from "../../components/Sidebar";
import { ExpenseItem } from "../types";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import SuccessToast from "./SuccessToast";

type ExpenseViewProps = {
  viewExpense: ExpenseItem;
  setIsViewMode: (val: boolean) => void;
  setViewExpense: (val: ExpenseItem | null) => void;
  setEditingId: (val: number | null) => void;
  setTitle: (val: string) => void;
  setAmount: (val: string) => void;
  setCategory: (val: string) => void;
  setDate: (val: string) => void;
  setDescription: (val: string) => void;
  expenses: ExpenseItem[];
  setEditingIndex: (val: number | null) => void;
  setShowModal: (val: boolean) => void;
  setExpenseToDelete: (val: number | null) => void;
  setShowDeleteModal: (val: boolean) => void;
  showDeleteModal: boolean;
  confirmDelete: () => void;
  showSuccess: boolean;
};

export default function ExpenseView({
  viewExpense,
  setIsViewMode,
  setViewExpense,
  setEditingId,
  setTitle,
  setAmount,
  setCategory,
  setDate,
  setDescription,
  expenses,
  setEditingIndex,
  setShowModal,
  setExpenseToDelete,
  setShowDeleteModal,
  showDeleteModal,
  confirmDelete,
  showSuccess,
}: ExpenseViewProps) {
  return (
    <div className="min-h-screen bg-[#020817] text-white flex overflow-hidden">
      {/* Glow Effects */}
      <div className="fixed top-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-200px] left-[-100px] w-[400px] h-[400px] bg-indigo-500/20 blur-[140px] rounded-full pointer-events-none" />

      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-800">
            <button
              onClick={() => {
                setIsViewMode(false);
                setViewExpense(null);
              }}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition group"
            >
              <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
              <span className="font-medium">Back</span>
            </button>
            <h1 className="text-2xl font-bold text-white tracking-wide">Expense Details</h1>
            <div className="w-16"></div> {/* Spacer for alignment */}
          </div>

          {/* Main Content Card */}
          <div className="bg-[#071028]/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden space-y-8">
            {/* Expense Information */}
            <div>
              <h2 className="text-lg font-semibold text-slate-300 mb-4 tracking-wider uppercase text-xs">Expense Information</h2>
              <div className="border-t border-dashed border-slate-800 pt-4 grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">Expense ID</span>
                  <span className="text-white font-mono font-semibold mt-1">
                    EXP-{viewExpense.id.toString().padStart(3, "0")}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">Title</span>
                  <span className="text-white font-medium mt-1">{viewExpense.title}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">Category</span>
                  <span className="text-white font-medium mt-1">{viewExpense.category}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">Amount</span>
                  <span className="text-emerald-400 font-semibold mt-1 text-lg">
                    ₹{new Intl.NumberFormat("en-IN").format(viewExpense.amount)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">Date</span>
                  <span className="text-white font-medium mt-1">
                    {new Date(viewExpense.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">Status</span>
                  <span className="mt-1">
                    <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-500/20">
                      {viewExpense.status || "Approved"}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-slate-300 mb-4 tracking-wider uppercase text-xs">Description</h2>
              <div className="border-t border-dashed border-slate-800 pt-4">
                <p className="text-slate-300 leading-relaxed bg-[#020817]/50 rounded-xl p-4 border border-slate-900">
                  {viewExpense.notes || "No description provided."}
                </p>
              </div>
            </div>

            {/* Attachments */}
            <div>
              <h2 className="text-lg font-semibold text-slate-300 mb-4 tracking-wider uppercase text-xs">Attachments</h2>
              <div className="border-t border-dashed border-slate-800 pt-4">
                <div className="flex items-center gap-3 bg-[#020817]/50 rounded-xl p-4 border border-slate-900 group hover:border-blue-500/30 transition cursor-pointer">
                  <div className="p-2 bg-blue-600/10 rounded-lg text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paperclip"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">
                      {viewExpense.attachment_url ? viewExpense.attachment_url.split("/").pop() : "Invoice.pdf"}
                    </p>
                    <p className="text-xs text-slate-500">PDF Document</p>
                  </div>
                  {viewExpense.attachment_url ? (
                    <a
                      href={viewExpense.attachment_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-blue-300 text-sm font-medium transition px-3 py-1 bg-blue-500/10 rounded-lg border border-blue-500/20"
                    >
                      Download
                    </a>
                  ) : (
                    <span className="text-slate-500 text-sm font-medium px-3 py-1 bg-slate-500/10 rounded-lg border border-slate-500/20">
                      Placeholder
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-dashed border-slate-800 pt-6 flex justify-center gap-4">
              <button
                onClick={() => {
                  setIsViewMode(false);
                  setEditingId(viewExpense.id);
                  setTitle(viewExpense.title);
                  setAmount(viewExpense.amount.toString());
                  setCategory(viewExpense.category);
                  setDate(viewExpense.date);
                  setDescription(viewExpense.notes || "");
                  const index = expenses.findIndex((e) => e.id === viewExpense.id);
                  setEditingIndex(index !== -1 ? index : null);
                  setViewExpense(null);
                  setShowModal(true);
                }}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2.5 rounded-xl font-medium transition flex items-center gap-2 shadow-lg shadow-yellow-600/10"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  setExpenseToDelete(viewExpense.id);
                  setShowDeleteModal(true);
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </main>

      <DeleteConfirmationModal
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
        setExpenseToDelete={setExpenseToDelete}
        confirmDelete={confirmDelete}
      />
      <SuccessToast showSuccess={showSuccess} />
    </div>
  );
}
