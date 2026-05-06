import { Link } from 'react-router-dom';

/**
 * Footer with brand mark, simple link columns, and a delicate divider.
 * Kept text-only to preserve the editorial flower-shop feel.
 */
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-blush-100 bg-cream-100/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl tracking-tight text-ink-900">
            Sunflower
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
            Handcrafted bouquets, dried arrangements, and felt keepsakes —
            delivered with care for every season of life.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-ink-900 uppercase">
            Shop
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/shop?occasion=birthday" className="text-ink-500 transition hover:text-ink-900">
                Birthday
              </Link>
            </li>
            <li>
              <Link to="/shop?occasion=love" className="text-ink-500 transition hover:text-ink-900">
                Love
              </Link>
            </li>
            <li>
              <Link to="/shop?occasion=anniversary" className="text-ink-500 transition hover:text-ink-900">
                Anniversary
              </Link>
            </li>
            <li>
              <Link to="/shop?occasion=sympathy" className="text-ink-500 transition hover:text-ink-900">
                Sympathy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-ink-900 uppercase">
            Studio
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="text-ink-500">Mon – Sat · 9am – 7pm</li>
            <li className="text-ink-500">42 Linden Lane</li>
            <li className="text-ink-500">hello@sunflower.shop</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-blush-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-5 text-xs text-ink-500 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Sunflower Studio. Made with care.</p>
          <p>Free local delivery on orders over $60.</p>
        </div>
      </div>
    </footer>
  );
}
