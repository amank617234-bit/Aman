"use client";

interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteInvoiceModal({ open, onConfirm, onCancel }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
      <div className="bg-[#071028] p-8 rounded-3xl w-full max-w-sm border border-rose-500/30 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-rose-400 text-2xl">⚠</span>
          <h2 className="text-xl text-white font-bold">Delete Invoice?</h2>
        </div>
        <p className="text-slate-400 text-sm mb-6">
          This action is permanent and cannot be undone. All invoice data including line items will be removed.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onConfirm}
            className="flex-1 bg-rose-600 hover:bg-rose-700 px-5 py-2.5 rounded-xl text-white font-medium transition"
          >
            Delete
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-slate-800 hover:bg-slate-700 px-5 py-2.5 rounded-xl text-white transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
