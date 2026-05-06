import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastViewport from './components/Toast';

import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';

/* Reset scroll position whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

/**
 * Top-level app shell.
 * Providers are wired in main.jsx; here we just compose the route tree.
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/order/:id"
            element={<OrderConfirmationPage />}
          />
          <Route
            path="*"
            element={
              <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
                <h1 className="font-serif text-5xl text-ink-900">404</h1>
                <p className="mt-3 text-ink-500">
                  This bouquet seems to have wandered off.
                </p>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <ToastViewport />
    </>
  );
}
