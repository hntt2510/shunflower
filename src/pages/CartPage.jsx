import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

/**
 * Cart page: list of line items with qty controls, subtotal, and a
 * primary CTA toward checkout. Empty state is friendly, not punishing.
 */
export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center sm:px-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blush-100 text-blush-500">
          <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6h15l-1.5 9h-12z" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M6 6L4 2H1" />
          </svg>
        </div>
        <h1 className="mt-6 font-serif text-4xl text-ink-900">
          Your cart is empty
        </h1>
        <p className="mt-2 max-w-md text-ink-500">
          Browse our seasonal bouquets and find one that fits the occasion.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blush-500"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  const shipping = 8;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      <header className="mb-10">
        <p className="text-xs font-semibold tracking-[0.22em] text-blush-500 uppercase">
          Cart
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink-900 sm:text-5xl">
          Your selections
        </h1>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Line items */}
        <ul className="divide-y divide-blush-100 rounded-2xl border border-blush-100 bg-white/70">
          {items.map((it) => (
            <li
              key={it.id}
              className="flex items-center gap-4 p-4 sm:gap-5 sm:p-5"
            >
              <Link
                to={`/product/${it.id}`}
                className="flex-none overflow-hidden rounded-xl"
              >
                <img
                  src={it.image}
                  alt={it.name}
                  className="h-20 w-20 object-cover transition hover:scale-105 sm:h-24 sm:w-24"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  to={`/product/${it.id}`}
                  className="block truncate font-serif text-lg text-ink-900 transition hover:text-blush-500"
                >
                  {it.name}
                </Link>
                <p className="mt-0.5 text-xs tracking-wide text-ink-500 capitalize">
                  {it.occasion} · {it.tag}
                </p>

                <div className="mt-3 flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-blush-200 bg-white">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        updateQuantity(it.id, Math.max(1, it.quantity - 1))
                      }
                      className="px-3 py-1.5 text-ink-700 transition hover:text-ink-900"
                    >
                      −
                    </button>
                    <span className="min-w-6 text-center text-sm font-medium text-ink-900">
                      {it.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        updateQuantity(it.id, it.quantity + 1)
                      }
                      className="px-3 py-1.5 text-ink-700 transition hover:text-ink-900"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(it.id)}
                    className="text-xs text-ink-500 underline-offset-2 transition hover:text-blush-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-medium text-ink-900">
                  ${(it.price * it.quantity).toFixed(0)}
                </p>
                <p className="mt-0.5 text-xs text-ink-500">
                  ${it.price} each
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-blush-100 bg-cream-100/50 p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-ink-900 uppercase">
              Order summary
            </p>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">Subtotal</dt>
                <dd className="text-ink-900">${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Local delivery</dt>
                <dd className="text-ink-900">${shipping.toFixed(2)}</dd>
              </div>
              <div className="mt-3 flex justify-between border-t border-blush-200 pt-3 text-base">
                <dt className="font-medium text-ink-900">Total</dt>
                <dd className="font-medium text-ink-900">
                  ${total.toFixed(2)}
                </dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-full bg-ink-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blush-500"
            >
              Proceed to checkout
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="mt-3 block w-full text-center text-xs text-ink-500 underline-offset-2 transition hover:text-blush-500 hover:underline"
            >
              Clear cart
            </button>
          </div>

          <p className="mt-4 px-2 text-xs text-ink-500">
            Free local delivery on orders over $60. Same-day available before
            11 AM.
          </p>
        </aside>
      </div>
    </div>
  );
}
