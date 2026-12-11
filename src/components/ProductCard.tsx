"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, type Product } from "@/lib/products";
import ProductArt from "./ProductArt";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <Link
        href={`/product/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="block"
      >
        <ProductArt product={product} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {product.category} · {product.unit}
        </p>
        <h3 className="mt-1 font-semibold leading-snug text-slate-900">
          <Link
            href={`/product/${product.slug}`}
            className="hover:text-red-700"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-amber-600" aria-label={`Rated ${product.rating} out of 5`}>
          {"★".repeat(Math.round(product.rating))}{" "}
          <span className="text-slate-500">
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </p>
        <div className="mt-auto flex items-end justify-between pt-4">
          <p className="text-xl font-bold text-slate-900">
            {formatPrice(product.price)}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className={`rounded-full px-4 py-2 text-sm font-semibold text-white transition ${
              added ? "bg-emerald-600" : "bg-red-700 hover:bg-red-800"
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
