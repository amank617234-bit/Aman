"use client";

import { useEffect } from "react";
import type { ToastMessage } from "../types/invoice";

interface Props {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

const ICONS: Record<ToastMessage["type"], string> = {
  success: "✓",
  error: "✕",
  info: "ℹ",
};

const STYLES: Record<ToastMessage["type"], string> = {
  success: "bg-emerald-900/90 border-emerald-500/40 text-emerald-200",
  error: "bg-rose-900/90 border-rose-500/40 text-rose-200",
  info: "bg-blue-900/90 border-blue-500/40 text-blue-200",
};

export default function InvoiceToast({ toasts, onRemove }: Props) {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-sm pointer-events-auto animate-in slide-in-from-right-5 ${STYLES[t.type]}`}
        >
          <span className="font-bold text-base shrink-0">{ICONS[t.type]}</span>
          <span className="text-sm font-medium">{t.message}</span>
          <button
            onClick={() => onRemove(t.id)}
            className="ml-auto opacity-60 hover:opacity-100 transition text-base leading-none"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
