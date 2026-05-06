import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
];

/**
 * Sticky, glassy navigation bar.
 * Shows a wordmark, primary nav, and a cart badge with live item count.
 */
export default function Navbar() {
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Solid surface once the user scrolls — keeps the hero looking clean.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reset scroll state when navigating to a non-home page (forces solid bg).
  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        transparent
          ? 'bg-transparent'
          : 'border-b border-blush-100 bg-cream-50/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="group flex items-center gap-2">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-200/80 text-blush-600 transition-transform group-hover:rotate-12"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M12 2c1.7 0 3 1.3 3 3 0 .4-.1.8-.2 1.1 1-.4 2.1-.5 3.2-.1 1.6.6 2.5 2.4 1.9 4-.1.4-.3.7-.6 1 .4.2.7.4 1 .8 1 1.4.6 3.3-.8 4.3-.3.2-.7.4-1.1.5.3.3.5.7.6 1.1.5 1.6-.4 3.4-2 3.9-1.1.3-2.2.1-3.1-.4 0 1.7-1.4 3-3 3s-3-1.3-3-3c-.9.5-2 .7-3.1.4-1.6-.5-2.5-2.3-2-3.9.1-.4.3-.8.6-1.1-.4-.1-.8-.3-1.1-.5-1.4-1-1.8-2.9-.8-4.3.3-.4.6-.6 1-.8-.3-.3-.5-.6-.6-1-.6-1.6.3-3.4 1.9-4 1.1-.4 2.2-.3 3.2.1-.1-.3-.2-.7-.2-1.1 0-1.7 1.3-3 3-3z" />
            </svg>
          </span>
          <span className="font-serif text-2xl tracking-tight text-ink-900">
            Sunflower
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors ${
                  isActive
                    ? 'text-ink-900'
                    : 'text-ink-500 hover:text-ink-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/cart"
          className="relative inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-4 py-2 text-sm text-ink-900 shadow-sm transition hover:border-blush-300 hover:bg-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6h15l-1.5 9h-12z" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M6 6L4 2H1" />
          </svg>
          <span className="hidden sm:inline">Cart</span>
          {itemCount > 0 && (
            <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blush-500 px-1.5 text-xs font-medium text-white">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
