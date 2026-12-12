"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { ORDERS_PAUSED, notifyBuyingLocked } from "@/lib/store";

export default function ProductActions({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="qty" className="text-sm font-semibold text-ink">
          Quantity
        </label>
        <div className="flex items-center rounded-full border border-line">
          <button
            type="button"
            disabled={ORDERS_PAUSED}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-lg font-bold text-ink hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-ink"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <input
            id="qty"
            type="number"
            min={1}
            max={99}
            value={qty}
            disabled={ORDERS_PAUSED}
            onChange={(e) => {
              const n = parseInt(e.target.value, 10);
              setQty(Number.isNaN(n) ? 1 : Math.min(99, Math.max(1, n)));
            }}
            className="w-12 border-0 text-center text-sm font-bold outline-none disabled:bg-transparent disabled:opacity-40"
            aria-label="Quantity"
          />
          <button
            type="button"
            disabled={ORDERS_PAUSED}
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            className="px-3 py-2 text-lg font-bold text-ink hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={ORDERS_PAUSED ? notifyBuyingLocked : handleAdd}
          aria-disabled={ORDERS_PAUSED || undefined}
          title={ORDERS_PAUSED ? "Orders are temporarily paused" : undefined}
          className={`rounded-full px-6 py-3 text-base font-bold text-white transition ${
            ORDERS_PAUSED
              ? "cursor-not-allowed bg-[#b9c4cf]"
              : added
                ? "bg-leaf"
                : "bg-brand hover:bg-brand-dark"
          }`}
        >
          {ORDERS_PAUSED ? "Add to Cart 🔒" : added ? "Added to Cart ✓" : "Add to Cart"}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        In stock · Free delivery on orders over $35 · Easy 7-day returns
      </p>
    </div>
  );
}
