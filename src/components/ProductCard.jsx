import { Link } from 'react-router-dom';
import { TAG_STYLES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

/**
 * Catalog card.
 * - Image scales gently on hover (Apple-product-page feel).
 * - "Add" button appears on hover for desktop, always visible on mobile.
 * - Emotional tag is colored via the TAG_STYLES lookup table.
 */
export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const { show } = useToast();

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product, 1);
    show(`${product.name} was added to your cart`, {
      title: 'Added to cart',
      image: product.image,
    });
  };

  const tagClass =
    TAG_STYLES[product.tag] || 'bg-cream-200 text-ink-700 ring-cream-200';

  return (
    <Link
      to={`/product/${product.id}`}
      className="group animate-fade-in-up relative flex flex-col"
      style={{ animationDelay: `${Math.min(index * 60, 480)}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-blush-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <span
          className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide ring-1 ring-inset ${tagClass}`}
        >
          {product.tag}
        </span>

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-medium text-ink-900 opacity-100 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-white hover:shadow-md md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add
        </button>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-serif text-lg text-ink-900">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs tracking-wide text-ink-500 capitalize">
            {product.occasion} · {product.type}
          </p>
        </div>
        <p className="flex-none font-medium text-ink-900">${product.price}</p>
      </div>
    </Link>
  );
}
