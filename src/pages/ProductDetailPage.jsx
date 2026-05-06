import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProductById, TAG_STYLES, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';

// Three.js + drei is a heavy bundle (~700kb gz); only load it when the
// shopper actually opens the 3D preview tab.
const Bouquet3D = lazy(() => import('../components/Bouquet3D'));

/**
 * Product detail page.
 * Layout: image gallery + 3D preview tab on the left, product info on the right.
 * "Add to Cart" pushes to the cart and shows a toast.
 */
export default function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const [activeImage, setActiveImage] = useState(0);
  const [view, setView] = useState('photo'); // 'photo' | '3d'
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { show } = useToast();

  // Reset gallery state when navigating between products.
  useEffect(() => {
    setActiveImage(0);
    setView('photo');
    setQty(1);
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!product) return <Navigate to="/shop" replace />;

  const tagClass =
    TAG_STYLES[product.tag] || 'bg-cream-200 text-ink-700 ring-cream-200';

  const handleAdd = () => {
    addItem(product, qty);
    show(`${qty} × ${product.name} added`, {
      title: 'Added to cart',
      image: product.image,
    });
  };

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.type === product.type || p.occasion === product.occasion),
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14">
      {/* breadcrumb */}
      <nav className="text-xs text-ink-500">
        <Link to="/" className="transition hover:text-ink-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="transition hover:text-ink-900">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink-900">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        {/* ---------- Visual ---------- */}
        <div>
          {/* view switcher */}
          <div className="mb-3 inline-flex rounded-full border border-blush-200 bg-white/80 p-1 text-xs">
            <button
              type="button"
              onClick={() => setView('photo')}
              className={`rounded-full px-4 py-1.5 transition ${
                view === 'photo'
                  ? 'bg-ink-900 text-white'
                  : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              Photo
            </button>
            <button
              type="button"
              onClick={() => setView('3d')}
              className={`rounded-full px-4 py-1.5 transition ${
                view === '3d'
                  ? 'bg-ink-900 text-white'
                  : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              3D preview
            </button>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-3xl bg-blush-50">
            {view === 'photo' ? (
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blush-50 to-leaf-50">
                    <p className="animate-pulse text-sm text-ink-500">
                      Preparing 3D bouquet…
                    </p>
                  </div>
                }
              >
                <Bouquet3D typeKey={product.type} className="!rounded-3xl" />
              </Suspense>
            )}
          </div>

          {view === 'photo' && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {product.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square overflow-hidden rounded-2xl ring-2 transition ${
                    activeImage === idx
                      ? 'ring-blush-400'
                      : 'ring-transparent hover:ring-blush-200'
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ---------- Info ---------- */}
        <div className="flex flex-col">
          <span
            className={`self-start rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${tagClass}`}
          >
            {product.tag}
          </span>

          <h1 className="mt-4 font-serif text-4xl text-ink-900 sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm tracking-wide text-ink-500 capitalize">
            {product.occasion} · {product.type}
          </p>
          <p className="mt-6 text-2xl font-medium text-ink-900">
            ${product.price}
          </p>

          <p className="mt-6 max-w-prose leading-relaxed text-ink-700">
            {product.description}
          </p>

          {/* qty + add */}
          <div className="mt-8 flex items-stretch gap-3">
            <div className="inline-flex items-center rounded-full border border-blush-200 bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-3 text-ink-700 transition hover:text-ink-900"
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm font-medium text-ink-900">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-3 text-ink-700 transition hover:text-ink-900"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 rounded-full bg-ink-900 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-ink-900/15 transition hover:-translate-y-0.5 hover:bg-blush-500"
            >
              Add to cart · ${product.price * qty}
            </button>
          </div>

          {/* delivery callout */}
          <div className="mt-8 rounded-2xl border border-leaf-200 bg-leaf-50/70 p-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-leaf-500 uppercase">
              Delivery
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Choose your exact delivery date at checkout — we hand-tie the
              bouquet that morning so it arrives at its peak.
            </p>
          </div>

          {/* care notes */}
          <details className="mt-4 rounded-2xl border border-blush-100 bg-white/60 p-5 [&[open]>summary>span:last-child]:rotate-45">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-ink-900">
              Care &amp; longevity
              <span className="text-lg leading-none transition-transform">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Trim stems at an angle, change the water every 2 days, and keep
              away from direct sun. Dried and felt arrangements are care-free —
              dust gently with a soft brush.
            </p>
          </details>
        </div>
      </div>

      {/* ---------- Related ---------- */}
      {related.length > 0 && (
        <section className="mt-24">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-2xl text-ink-900 sm:text-3xl">
              You may also love
            </h2>
            <Link
              to="/shop"
              className="hidden text-sm text-ink-700 underline-offset-4 transition hover:text-ink-900 hover:underline sm:inline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
