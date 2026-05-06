import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sunflower:orders:v1';

/**
 * useOrders
 * ---------
 * Hook persisting placed orders to localStorage.
 * Status defaults to "shipping" on creation per the brief.
 */
export function useOrders() {
  const [orders, setOrders] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      /* ignore */
    }
  }, [orders]);

  /** Create a new order from cart items + checkout form data. */
  const createOrder = useCallback(({ items, subtotal, customer }) => {
    const order = {
      id: `SF-${Date.now().toString(36).toUpperCase()}`,
      placedAt: new Date().toISOString(),
      status: 'shipping',
      items,
      subtotal,
      shipping: 8,
      total: subtotal + 8,
      customer,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const getOrder = useCallback(
    (id) => orders.find((o) => o.id === id),
    [orders],
  );

  return { orders, createOrder, getOrder };
}
