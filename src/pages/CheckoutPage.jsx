import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../hooks/useOrders';

/* Today + 14 days, in YYYY-MM-DD form for the date input bounds. */
const todayISO = () => new Date().toISOString().split('T')[0];
const inDaysISO = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
};

/**
 * Checkout form. Single page, validates basic required fields, creates
 * an order in localStorage, then routes to /order/:id.
 */
export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { createOrder } = useOrders();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    deliveryDate: inDaysISO(2),
    cardMessage: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  // Tracks whether we've already kicked off an order so the empty-cart
  // guard below doesn't redirect us back to /cart after clearCart() runs.
  const [placing, setPlacing] = useState(false);

  // If the user lands here with no items (and isn't mid-order), bounce them.
  if (items.length === 0 && !placing) return <Navigate to="/cart" replace />;

  const shipping = 8;
  const total = subtotal + shipping;

  const update = (k) => (e) => {
    setForm((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7)
      next.phone = 'Please enter a valid phone number';
    if (!form.address.trim()) next.address = 'Please enter a delivery address';
    if (!form.deliveryDate) next.deliveryDate = 'Pick a delivery date';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setPlacing(true);
    // Simulate a network roundtrip so the CTA has a moment of life.
    window.setTimeout(() => {
      const order = createOrder({
        items,
        subtotal,
        customer: { ...form },
      });
      // Navigate first so this page unmounts before clearCart's state
      // update can re-trigger the "cart is empty" guard.
      navigate(`/order/${order.id}`, { state: { order }, replace: true });
      clearCart();
    }, 700);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      <header className="mb-10">
        <Link
          to="/cart"
          className="text-xs text-ink-500 underline-offset-2 transition hover:text-ink-900 hover:underline"
        >
          ← Back to cart
        </Link>
        <h1 className="mt-3 font-serif text-4xl text-ink-900 sm:text-5xl">
          Checkout
        </h1>
        <p className="mt-2 max-w-xl text-sm text-ink-500">
          Tell us where these flowers should go and when. We'll handle the
          rest.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="grid gap-10 lg:grid-cols-[1fr_360px]"
      >
        {/* ---------- Form fields ---------- */}
        <div className="space-y-6">
          <Section title="Contact">
            <Field
              label="Full name"
              error={errors.fullName}
              input={
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={update('fullName')}
                  className={inputClass(errors.fullName)}
                />
              }
            />
            <Field
              label="Phone number"
              hint="So we can reach you on delivery day"
              error={errors.phone}
              input={
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="(555) 123 4567"
                  className={inputClass(errors.phone)}
                />
              }
            />
          </Section>

          <Section title="Delivery">
            <Field
              label="Delivery address"
              error={errors.address}
              input={
                <textarea
                  required
                  rows={3}
                  autoComplete="street-address"
                  value={form.address}
                  onChange={update('address')}
                  placeholder="Street, apt, city, postcode"
                  className={inputClass(errors.address) + ' resize-none'}
                />
              }
            />

            {/* Delivery date — visually emphasized per UX brief. */}
            <div className="rounded-2xl border-2 border-leaf-200 bg-leaf-50/60 p-5">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-leaf-200 text-leaf-500">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18M8 3v4M16 3v4" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-[0.18em] text-leaf-500 uppercase">
                    Delivery date · important
                  </p>
                  <p className="mt-1 text-sm text-ink-700">
                    Choose a date within the next two weeks. We'll arrange the
                    bouquet that morning.
                  </p>
                  <input
                    type="date"
                    required
                    min={todayISO()}
                    max={inDaysISO(14)}
                    value={form.deliveryDate}
                    onChange={update('deliveryDate')}
                    className="mt-3 w-full rounded-xl border border-leaf-300 bg-white px-4 py-3 text-sm text-ink-900 outline-none focus:border-leaf-400"
                  />
                  {errors.deliveryDate && (
                    <p className="mt-1 text-xs text-blush-500">
                      {errors.deliveryDate}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Section>

          <Section title="Card message" subtitle="Optional — included with the bouquet">
            <textarea
              rows={4}
              maxLength={240}
              value={form.cardMessage}
              onChange={update('cardMessage')}
              placeholder="Happy birthday — wishing you a soft, sunlit day."
              className={inputClass() + ' resize-none'}
            />
            <p className="text-right text-xs text-ink-500">
              {form.cardMessage.length}/240
            </p>
          </Section>
        </div>

        {/* ---------- Summary + place order ---------- */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-blush-100 bg-cream-100/50 p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-ink-900 uppercase">
              Order summary
            </p>

            <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1 scroll-soft">
              {items.map((it) => (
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
                <dd className="text-ink-900">${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Local delivery</dt>
                <dd className="text-ink-900">${shipping.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between border-t border-blush-200 pt-2 text-base">
                <dt className="font-medium text-ink-900">Total</dt>
                <dd className="font-medium text-ink-900">
                  ${total.toFixed(2)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 block w-full rounded-full bg-ink-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blush-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Placing order…' : 'Place order'}
            </button>
            <p className="mt-3 text-center text-[11px] text-ink-500">
              No real payment is processed in this demo.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

/* ---------- Tiny presentational helpers ---------- */

function Section({ title, subtitle, children }) {
  return (
    <section className="rounded-2xl border border-blush-100 bg-white/70 p-6">
      <h2 className="font-serif text-xl text-ink-900">{title}</h2>
      {subtitle && <p className="mt-1 text-xs text-ink-500">{subtitle}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, hint, input, error }) {
  return (
    <label className="block">
      <span className="text-xs font-medium tracking-wide text-ink-900 uppercase">
        {label}
      </span>
      {hint && <span className="block text-xs text-ink-500">{hint}</span>}
      <div className="mt-2">{input}</div>
      {error && <p className="mt-1 text-xs text-blush-500">{error}</p>}
    </label>
  );
}

function inputClass(error) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-blush-400 ${
    error ? 'border-blush-400' : 'border-blush-200'
  }`;
}
