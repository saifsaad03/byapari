import React from 'react';
import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useBepari } from '../context/BepariContext';

export default function ToastContainer() {
  const { toasts } = useBepari();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full px-3 sm:px-0 pointer-events-none">
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl shadow-xl border backdrop-blur-sm transition-all ${
              isError
                ? 'bg-rose-950/95 text-rose-50 border-rose-700'
                : isInfo
                ? 'bg-teal-950/95 text-teal-50 border-teal-700'
                : 'bg-emerald-950/95 text-emerald-50 border-emerald-700'
            }`}
          >
            {isError ? (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            ) : isInfo ? (
              <Info className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            )}
            <p className="text-sm font-medium leading-snug">{toast.message}</p>
          </div>
        );
      })}
    </div>
  );
}
