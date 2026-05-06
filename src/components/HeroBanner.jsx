import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const BANNER_SRC = '/banner/banner.jpg';

/**
 * Editorial hero with a soft parallax effect.
 * The banner image translates slowly on scroll while the gradient mask
 * keeps copy readable across all viewports.
 */
export default function HeroBanner() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      // Subtle parallax — capped so it never feels nauseating on long scrolls.
      setOffset(Math.min(window.scrollY * 0.25, 80));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative isolate -mt-20 h-[88svh] min-h-[520px] w-full overflow-hidden">
      <img
        src={BANNER_SRC}
        alt="Studio bouquet of seasonal flowers"
        className="absolute inset-0 h-[110%] w-full object-cover will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-cream-50/40 via-cream-50/10 to-cream-50"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent"
      />

      <div className="relative z-10 flex h-full items-end pb-20 sm:pb-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <p className="animate-fade-in text-xs font-medium tracking-[0.32em] text-white/90 uppercase">
            Spring · 2026 collection
          </p>
          <h1 className="animate-fade-in-up mt-3 max-w-3xl font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Flowers, <em className="italic text-blush-200">arranged</em> with
            quiet intention.
          </h1>
          <p
            className="animate-fade-in-up mt-5 max-w-xl text-base text-white/85 sm:text-lg"
            style={{ animationDelay: '120ms' }}
          >
            Hand-tied tulips, cloud-like hydrangeas, lasting dried bundles, and
            felt keepsakes — delivered the day you choose.
          </p>
          <div
            className="animate-fade-in-up mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink-900 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-blush-100"
            >
              Shop the collection
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link
              to="/shop?occasion=love"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              For someone you love
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
