"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "./products";

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "amm-cart-v1";

interface StoredLine {
  slug: string;
  qty: number;
}

function loadStored(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: StoredLine[] = JSON.parse(raw);
    return parsed
      .map((l) => {
        const product = getProduct(l.slug);
        return product ? { product, qty: Math.max(1, l.qty) } : null;
      })
      .filter((l): l is CartLine => l !== null);
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted cart once on the client (avoids server/client mismatch).
  useEffect(() => {
    setLines(loadStored());
    setHydrated(true);
  }, []);

  // Persist on every change (after first hydration).
  useEffect(() => {
    if (!hydrated) return;
    const stored: StoredLine[] = lines.map((l) => ({
      slug: l.product.slug,
      qty: l.qty,
    }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [lines, hydrated]);

  const add = useCallback((product: Product, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.slug === product.slug);
      if (existing) {
        return prev.map((l) =>
          l.product.slug === product.slug
            ? { ...l, qty: Math.min(99, l.qty + qty) }
            : l,
        );
      }
      return [...prev, { product, qty }];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.product.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.product.slug !== slug)
        : prev.map((l) =>
            l.product.slug === slug ? { ...l, qty: Math.min(99, qty) } : l,
          ),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce(
      (sum, l) => sum + l.product.price * l.qty,
      0,
    );
    return { lines, count, subtotal, add, remove, setQty, clear };
  }, [lines, add, remove, setQty, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}
