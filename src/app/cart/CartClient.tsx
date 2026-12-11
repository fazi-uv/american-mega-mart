"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import {
  FREE_DELIVERY_THRESHOLD,
  formatPrice,
} from "@/lib/products";
import ProductArt from "@/components/ProductArt";

export default function CartClient() {
  const { lines, subtotal, setQty, remove, clear } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <p className="text-lg font-bold text-slate-900">Your cart is empty</p>
        <p className="mt-1 text-sm text-slate-600">
          Add some groceries and daily essentials to get started.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-red-700 px-6 py-3 text-sm font-bold text-white hover:bg-red-800"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-3">
      <div className="lg:col-span-2">
        {/* Free delivery progress */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          {remaining > 0 ? (
            <p className="text-sm font-semibold text-slate-700">
              Add {formatPrice(remaining)} more for free delivery
            </p>
          ) : (
            <p className="text-sm font-semibold text-emerald-700">
              You have free delivery!
            </p>
          )}
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress towards free delivery"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ul className="mt-6 divide-y divide-slate-200">
          {lines.map(({ product, qty }) => (
            <li key={product.slug} className="flex gap-4 py-5">
              <Link
                href={`/product/${product.slug}`}
                className="w-24 shrink-0 sm:w-28"
                aria-label={`View ${product.name}`}
              >
                <ProductArt product={product} size="sm" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-slate-900">
                      <Link
                        href={`/product/${product.slug}`}
                        className="hover:text-red-700"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-500">
                      {product.category} · {product.unit}
                    </p>
                  </div>
                  <p className="font-bold text-slate-900">
                    {formatPrice(product.price * qty)}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-slate-300">
                    <button
                      type="button"
                      onClick={() => setQty(product.slug, qty - 1)}
                      className="px-3 py-1.5 text-base font-bold text-slate-700 hover:text-red-700"
                      aria-label={`Decrease quantity of ${product.name}`}
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-bold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(product.slug, qty + 1)}
                      className="px-3 py-1.5 text-base font-bold text-slate-700 hover:text-red-700"
                      aria-label={`Increase quantity of ${product.name}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(product.slug)}
                    className="text-sm font-semibold text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={clear}
          className="mt-4 text-sm font-semibold text-slate-500 hover:text-red-700 hover:underline"
        >
          Clear cart
        </button>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-extrabold text-slate-900">
          Order summary
        </h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-600">Subtotal</dt>
            <dd className="font-semibold">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-600">Delivery</dt>
            <dd className="font-semibold">
              {remaining > 0 ? "Calculated at checkout" : "FREE"}
            </dd>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
            <dt className="font-bold">Total</dt>
            <dd className="font-extrabold">{formatPrice(subtotal)}</dd>
          </div>
        </dl>
        <Link
          href="/checkout"
          className="mt-6 block rounded-full bg-red-700 px-6 py-3 text-center text-base font-bold text-white hover:bg-red-800"
        >
          Proceed to Checkout
        </Link>
        <Link
          href="/shop"
          className="mt-3 block text-center text-sm font-semibold text-red-700 hover:underline"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
