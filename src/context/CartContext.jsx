import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'sunflower:cart:v1';

const CartContext = createContext(null);

/**
 * CartProvider
 * ------------
 * Persistent shopping-cart state backed by localStorage.
 * Items are stored as { id, name, price, image, quantity, ...meta }.
 * The reducer is intentionally lightweight — flowers don't have variants.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Mirror state to localStorage. Stringify failures (quota etc.) are silent.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  /** Add a product (or bump qty if it's already in the cart). */
  const addItem = (product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      if (existing) {
        return prev.map((it) =>
          it.id === product.id
            ? { ...it, quantity: it.quantity + quantity }
            : it,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          tag: product.tag,
          occasion: product.occasion,
          quantity,
        },
      ];
    });
  };

  const removeItem = (id) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity } : it)),
    );
  };

  const clearCart = () => setItems([]);

  // Derived totals — memoized so consumers don't recompute on every render.
  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, it) => sum + it.quantity, 0);
    const subtotal = items.reduce(
      (sum, it) => sum + it.price * it.quantity,
      0,
    );
    return { itemCount, subtotal };
  }, [items]);

  const value = {
    items,
    ...totals,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Hook for consuming the cart context. Throws if used outside the provider. */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
