"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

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
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-lg font-bold text-ink hover:text-brand"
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
            onChange={(e) => {
              const n = parseInt(e.target.value, 10);
              setQty(Number.isNaN(n) ? 1 : Math.min(99, Math.max(1, n)));
            }}
            className="w-12 border-0 text-center text-sm font-bold outline-none"
            aria-label="Quantity"
          />
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            className="px-3 py-2 text-lg font-bold text-ink hover:text-brand"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`rounded-full px-6 py-3 text-base font-bold text-white transition ${
            added ? "bg-leaf" : "bg-brand hover:bg-brand-dark"
          }`}
        >
          {added ? "Added to Cart ✓" : "Add to Cart"}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        Orders are paused while we prepare to open — you can add this to your cart now, and no payment is taken yet.
      </p>
    </div>
  );
}
