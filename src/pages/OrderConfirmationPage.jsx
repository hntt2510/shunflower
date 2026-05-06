import { Link, useLocation, useParams } from 'react-router-dom';
import { useOrders } from '../hooks/useOrders';

/* Pretty-print an ISO date (e.g. "Fri, May 8") for the delivery callout. */
const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Order confirmation.
 * Receives the freshly-created order via route state, with a fallback to
 * looking it up from the persisted orders store.
 */
export default function OrderConfirmationPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { getOrder } = useOrders();
  const order = state?.order ?? getOrder(id);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-serif text-3xl text-ink-900">Order not found</h1>
        <p className="mt-2 text-ink-500">
          We couldn't find that order. Try browsing the shop instead.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-full bg-ink-900 px-5 py-2.5 text-sm text-white"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
      {/* Hero confirmation card */}
      <div className="animate-fade-in-up overflow-hidden rounded-3xl border border-blush-100 bg-gradient-to-br from-blush-50 via-cream-50 to-leaf-50 p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf-200 text-leaf-500">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.22em] text-leaf-500 uppercase">
          Order confirmed
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink-900 sm:text-5xl">
          Thank you, {order.customer.fullName.split(' ')[0]}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-700">
          Your bouquet is being prepared. We've sent the details to the phone
          you provided and will reach out the morning of delivery.
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs text-ink-700">
          Order ID
          <span className="font-mono text-ink-900">{order.id}</span>
        </p>
      </div>

      {/* Status pill */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <StatusPill label="Placed" active done time="Now" />
        <StatusPill label="Shipping" active time="Today" />
        <StatusPill
          label="Arriving"
          time={formatDate(order.customer.deliveryDate)}
        />
      </div>

      {/* Detail panels */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Delivery */}
        <section className="rounded-2xl border-2 border-leaf-200 bg-leaf-50/60 p-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-leaf-500 uppercase">
            Delivery
          </p>
          <p className="mt-3 font-serif text-2xl text-ink-900">
            {formatDate(order.customer.deliveryDate)}
          </p>
          <p className="mt-1 text-sm text-ink-700">
            {order.customer.fullName}
            <br />
            {order.customer.address}
            <br />
            {order.customer.phone}
          </p>
          {order.customer.cardMessage && (
            <div className="mt-4 rounded-xl bg-white/80 p-4 text-sm text-ink-700 italic">
              “{order.customer.cardMessage}”
            </div>
          )}
        </section>

        {/* Items */}
        <section className="rounded-2xl border border-blush-100 bg-white/80 p-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-ink-900 uppercase">
            Order summary
          </p>

          <ul className="mt-4 space-y-3">
            {order.items.map((it) => (
              <li key={it.id} className="flex items-center gap-3">
                <img
                  src={it.image}
                  alt=""
                  className="h-12 w-12 flex-none rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-ink-900">{it.name}</p>
                  <p className="text-xs text-ink-500">Qty {it.quantity}</p>
                </div>
                <p className="text-sm text-ink-900">
                  ${(it.price * it.quantity).toFixed(0)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 border-t border-blush-200 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-500">Subtotal</dt>
              <dd className="text-ink-900">${order.subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-500">Local delivery</dt>
              <dd className="text-ink-900">${order.shipping.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-blush-200 pt-2 text-base">
              <dt className="font-medium text-ink-900">Total</dt>
              <dd className="font-medium text-ink-900">
                ${order.total.toFixed(2)}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blush-500"
        >
          Continue shopping
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

/* Compact step-pill for the Placed → Shipping → Arriving track. */
function StatusPill({ label, time, active, done }) {
  return (
    <div
      className={`rounded-2xl border p-4 ${
        active
          ? 'border-leaf-300 bg-leaf-50/60'
          : 'border-blush-100 bg-white/60'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${
            done
              ? 'bg-leaf-400 text-white'
              : active
              ? 'bg-leaf-200 text-leaf-500 animate-float-slow'
              : 'bg-blush-100 text-ink-500'
          }`}
        >
          {done ? '✓' : '·'}
        </span>
        <p className="text-xs font-semibold tracking-[0.18em] text-ink-900 uppercase">
          {label}
        </p>
      </div>
      <p className="mt-2 text-sm text-ink-700">{time}</p>
    </div>
  );
}
