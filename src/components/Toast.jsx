import { useToast } from '../context/ToastContext';

/**
 * Toast viewport.
 * Renders fixed in the top-right corner. Each toast is dismissible.
 * Used primarily for "Added to cart" feedback.
 */
export default function ToastViewport() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-3 px-4 sm:items-end sm:right-6 sm:left-auto">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="animate-toast pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-blush-200/70 bg-white/90 p-3 pr-4 shadow-lg shadow-blush-200/40 backdrop-blur-sm"
        >
          {t.image && (
            <img
              src={t.image}
              alt=""
              className="h-12 w-12 flex-none rounded-xl object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            {t.title && (
              <p className="truncate text-xs font-medium tracking-wide text-leaf-500 uppercase">
                {t.title}
              </p>
            )}
            <p className="truncate text-sm text-ink-900">{t.message}</p>
          </div>
          <button
            type="button"
            onClick={() => dismiss(t.id)}
            aria-label="Dismiss"
            className="text-ink-500 transition hover:text-ink-900"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
