type DeleteConfirmationModalProps = {
  showDeleteModal: boolean;
  setShowDeleteModal: (val: boolean) => void;
  setExpenseToDelete: (val: number | null) => void;
  confirmDelete: () => void;
};

export default function DeleteConfirmationModal({
  showDeleteModal,
  setShowDeleteModal,
  setExpenseToDelete,
  confirmDelete,
}: DeleteConfirmationModalProps) {
  if (!showDeleteModal) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60]">
      <div className="bg-[#071028] border border-slate-800 rounded-2xl p-6 w-full max-w-sm text-center">
        <h3 className="text-xl font-bold text-white mb-4">Confirm Deletion</h3>
        <p className="text-gray-300 mb-6">Are you sure you want to delete this expense?</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => {
              setShowDeleteModal(false);
              setExpenseToDelete(null);
            }}
            className="px-4 py-2 text-gray-300 hover:text-white transition"
          >
            Cancel
          </button>
          <button
            onClick={confirmDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
