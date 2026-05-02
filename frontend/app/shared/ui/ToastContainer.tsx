"use client";
import React from 'react';
import { useToast } from '../hooks/useToast';

export const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`pointer-events-auto p-4 rounded-xl border shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center justify-between min-w-[300px] animate-in slide-in-from-right-8 fade-in duration-300
            ${toast.type === 'error' ? 'bg-bg-elevated border-red-500 text-red-500' : 
              toast.type === 'success' ? 'bg-bg-elevated border-primary text-primary' : 
              'bg-bg-elevated border-blue-500 text-blue-500'}`}
        >
          <div className="flex items-center gap-3">
            <span className="font-bold">
              {toast.type === 'error' ? '✕' : toast.type === 'success' ? '✓' : 'ℹ'}
            </span>
            <span className="font-medium text-sm text-white">{toast.message}</span>
          </div>
          <button 
            onClick={() => removeToast(toast.id)} 
            className="opacity-50 hover:opacity-100 hover:text-white transition-opacity p-1 ml-4"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};
