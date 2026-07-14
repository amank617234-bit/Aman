type SuccessToastProps = {
  showSuccess: boolean;
};

export default function SuccessToast({ showSuccess }: SuccessToastProps) {
  if (!showSuccess) return null;

  return (
    <div className="fixed bottom-8 right-8 bg-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg z-[60] flex items-center gap-3">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span className="font-medium">Expense deleted successfully.</span>
    </div>
  );
}
