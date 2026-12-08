import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    ({ type = 'success', title, message, duration = 4500 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      {/* Global Toast Container — Top Right */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-4 top-20 z-[100] flex w-full max-w-sm flex-col gap-3 sm:right-6"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, x: 48, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 48, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-white p-4 shadow-lg ${
                  isSuccess ? 'border-[#16A34A]/30' : 'border-[#DC2626]/30'
                }`}
                role="alert"
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isSuccess
                      ? 'bg-[#16A34A]/10 text-[#16A34A]'
                      : 'bg-[#DC2626]/10 text-[#DC2626]'
                  }`}
                >
                  {isSuccess ? (
                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
                  ) : (
                    <AlertCircle className="h-5 w-5" strokeWidth={1.75} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      isSuccess ? 'text-[#15803D]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {toast.title || (isSuccess ? 'Berhasil' : 'Terjadi Kesalahan')}
                  </p>
                  {toast.message && (
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {toast.message}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  aria-label="Tutup notifikasi"
                  className="rounded-lg p-1 text-[#64748B] transition-colors duration-200 hover:bg-[#F4F7FB] hover:text-[#1E293B]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
