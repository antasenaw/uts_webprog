'use client';

import React from 'react';
import { useToast } from '@/context/ToastContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg pointer-events-auto
            animate-in fade-in slide-in-from-right-4 duration-300
            ${
              toast.type === 'success'
                ? 'bg-success text-white'
                : toast.type === 'error'
                ? 'bg-danger text-white'
                : 'bg-blue-500 text-white'
            }
          `}
        >
          {toast.type === 'success' && <CheckCircle size={20} className="shrink-0" />}
          {toast.type === 'error' && <AlertCircle size={20} className="shrink-0" />}
          {toast.type === 'info' && <Info size={20} className="shrink-0" />}

          <span className="text-sm font-medium flex-1">{toast.message}</span>

          <button
            onClick={() => removeToast(toast.id)}
            className="p-0.5 hover:bg-white/20 rounded transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
