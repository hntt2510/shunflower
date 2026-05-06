import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import { PRODUCTS } from '../data/products';

const DEFAULT_FILTERS = {
  minPrice: '',
  maxPrice: '',
  occasions: [],
  types: [],
  sort: 'newest',
};

/**
 * Catalog (Shop) page — browseable grid with filters & sort.
 * Filters are derived state; the URL ?occasion=love seeds initial state
 * so deep-links from the home page work nicely.
 */
export default function CatalogPage() {
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState(() => {
    const initial = { ...DEFAULT_FILTERS };
    const occasion = searchParams.get('occasion');
    const type = searchParams.get('type');
    if (occasion) initial.occasions = [occasion];
    if (type) initial.types = [type];
    return initial;
  });

  // If the user navigates here with new query params, refresh seed.
  useEffect(() => {
    const occasion = searchParams.get('occasion');
    const type = searchParams.get('type');
    setFilters((prev) => ({
      ...prev,
      occasions: occasion ? [occasion] : prev.occasions,
      types: type ? [type] : prev.types,
    }));
  }, [searchParams]);

  /* Derive the visible product list from current filter state. */
  const visible = useMemo(() => {
    const min = filters.minPrice === '' ? -Infinity : Number(filters.minPrice);
    const max = filters.maxPrice === '' ? Infinity : Number(filters.maxPrice);

    let list = PRODUCTS.filter((p) => {
      if (p.price < min || p.price > max) return false;
      if (filters.occasions.length && !filters.occasions.includes(p.occasion))
        return false;
      if (filters.types.length && !filters.types.includes(p.type))
        return false;
      return true;
    });

    switch (filters.sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        list = [...list].sort(
          (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
        );
    }
    return list;
  }, [filters]);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16">
      <header className="mb-10">
        <p className="text-xs font-semibold tracking-[0.22em] text-blush-500 uppercase">
          The Shop
        </p>
        <h1 className="mt-2 font-serif text-4xl text-ink-900 sm:text-5xl">
          Bouquets &amp; arrangements
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
          Each piece is hand-arranged in our studio. Filter by occasion, flower
          type, and price to find the one that fits.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <ProductFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
          resultCount={visible.length}
        />

        <div>
          {visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-blush-200 bg-white/50 p-10 text-center">
              <p className="font-serif text-xl text-ink-900">
                No bouquets match those filters
              </p>
              <p className="mt-2 text-sm text-ink-500">
                Try widening the price range or clearing the occasion.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
