import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, OCCASIONS } from '../data/products';

/**
 * Landing page.
 * - Parallax hero
 * - Editorial value props
 * - "Featured" grid (4 items)
 * - Occasion CTA strip
 */
export default function HomePage() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <>
      <HeroBanner />

      {/* ---------- Value props ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: 'Hand-tied daily',
              body: 'Each bouquet is arranged the morning of delivery — never sat in a fridge.',
            },
            {
              title: 'Choose your day',
              body: 'Pick the exact delivery date at checkout. We treat it as a promise.',
            },
            {
              title: 'For every season',
              body: 'Fresh tulips, garden hydrangeas, lasting dried bundles, and felt keepsakes.',
            },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-blush-100 bg-white/60 p-6">
              <h3 className="font-serif text-xl text-ink-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-blush-500 uppercase">
              Featured
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink-900 sm:text-4xl">
              Loved by our regulars
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden text-sm text-ink-700 underline-offset-4 transition hover:text-ink-900 hover:underline sm:inline"
          >
            View all →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ---------- Occasion CTA strip ---------- */}
      <section className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-blush-100 via-petal-100 to-leaf-100 p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-blush-600 uppercase">
            Shop by occasion
          </p>
          <h2 className="mt-2 max-w-2xl font-serif text-3xl text-ink-900 sm:text-4xl">
            Find the right flowers for the moment.
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {OCCASIONS.map((o) => (
              <Link
                key={o.id}
                to={`/shop?occasion=${o.id}`}
                className="rounded-full bg-white/90 px-5 py-2.5 text-sm text-ink-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                {o.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
