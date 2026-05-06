import { OCCASIONS, FLOWER_TYPES, SORT_OPTIONS } from '../data/products';

/**
 * Catalog filter rail. Controlled component — all state lives in CatalogPage.
 * Layout: stacked on mobile, sticky sidebar on desktop.
 */
export default function ProductFilters({
  filters,
  onChange,
  onReset,
  resultCount,
}) {
  const update = (patch) => onChange({ ...filters, ...patch });

  const toggleOccasion = (id) => {
    const next = filters.occasions.includes(id)
      ? filters.occasions.filter((o) => o !== id)
      : [...filters.occasions, id];
    update({ occasions: next });
  };

  const toggleType = (id) => {
    const next = filters.types.includes(id)
      ? filters.types.filter((t) => t !== id)
      : [...filters.types, id];
    update({ types: next });
  };

  return (
    <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:pr-2 scroll-soft">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-[0.2em] text-ink-900 uppercase">
          Filters
        </p>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-ink-500 underline-offset-2 transition hover:text-ink-900 hover:underline"
        >
          Reset
        </button>
      </div>
      <p className="mt-1 text-xs text-ink-500">
        {resultCount} {resultCount === 1 ? 'bouquet' : 'bouquets'}
      </p>

      {/* ---- Sort ---- */}
      <fieldset className="mt-7">
        <legend className="text-xs font-medium tracking-wide text-ink-900 uppercase">
          Sort by
        </legend>
        <div className="mt-3 flex flex-col gap-1.5">
          {SORT_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-ink-700"
            >
              <input
                type="radio"
                name="sort"
                value={opt.id}
                checked={filters.sort === opt.id}
                onChange={() => update({ sort: opt.id })}
                className="accent-blush-500"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* ---- Price ---- */}
      <fieldset className="mt-7 border-t border-blush-100 pt-6">
        <legend className="text-xs font-medium tracking-wide text-ink-900 uppercase">
          Price range
        </legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-xs text-ink-500">
            Min
            <input
              type="number"
              min="0"
              value={filters.minPrice}
              onChange={(e) => update({ minPrice: e.target.value })}
              placeholder="$0"
              className="mt-1 w-full rounded-lg border border-blush-200 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-blush-400"
            />
          </label>
          <label className="text-xs text-ink-500">
            Max
            <input
              type="number"
              min="0"
              value={filters.maxPrice}
              onChange={(e) => update({ maxPrice: e.target.value })}
              placeholder="$200"
              className="mt-1 w-full rounded-lg border border-blush-200 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-blush-400"
            />
          </label>
        </div>
      </fieldset>

      {/* ---- Occasion ---- */}
      <fieldset className="mt-7 border-t border-blush-100 pt-6">
        <legend className="text-xs font-medium tracking-wide text-ink-900 uppercase">
          Occasion
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {OCCASIONS.map((o) => {
            const active = filters.occasions.includes(o.id);
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => toggleOccasion(o.id)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  active
                    ? 'border-blush-400 bg-blush-100 text-blush-600'
                    : 'border-blush-200 bg-white text-ink-700 hover:border-blush-300'
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* ---- Flower type ---- */}
      <fieldset className="mt-7 border-t border-blush-100 pt-6">
        <legend className="text-xs font-medium tracking-wide text-ink-900 uppercase">
          Flower type
        </legend>
        <div className="mt-3 flex flex-col gap-1.5">
          {FLOWER_TYPES.map((t) => (
            <label
              key={t.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-ink-700"
            >
              <input
                type="checkbox"
                checked={filters.types.includes(t.id)}
                onChange={() => toggleType(t.id)}
                className="accent-blush-500"
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}
