import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);

/**
 * Tiny toast queue — used by "Add to cart" feedback.
 * Each toast has a stable id so it can be dismissed from anywhere.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (message, options = {}) => {
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `t-${Date.now()}-${Math.random()}`;
      const toast = {
        id,
        message,
        title: options.title,
        image: options.image,
        duration: options.duration ?? 2800,
      };
      setToasts((prev) => [...prev, toast]);
      window.setTimeout(() => dismiss(id), toast.duration);
      return id;
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ toasts, show, dismiss }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}
