"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import {
  FREE_DELIVERY_THRESHOLD,
  formatPrice,
} from "@/lib/products";
import { ORDERS_PAUSED, ORDERS_PAUSED_NOTICE, notifyBuyingLocked } from "@/lib/store";
import ProductImage from "@/components/ProductImage";

export default function CartClient() {
  const { lines, subtotal, setQty, remove, clear } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-line p-10 text-center">
        <Image
          src="/assets/avocado.jpg"
          alt="Fresh avocados"
          width={800}
          height={600}
          sizes="(max-width: 640px) calc(100vw - 32px), 384px"
          loading="lazy"
          className="mx-auto aspect-[4/3] w-full max-w-sm rounded-2xl object-cover"
        />
        <p className="mt-5 text-lg font-bold text-ink">Your cart is empty</p>
        <p className="mt-1 text-sm text-muted">
          Add some groceries and daily essentials to get started.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark"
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
        {ORDERS_PAUSED && (
          <div
            className="mb-6 rounded-2xl border border-amber bg-amber-bg p-4"
            role="note"
          >
            <p className="font-extrabold text-[#5c3d00]">
              ⏸ {ORDERS_PAUSED_NOTICE}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#5c3d00]">
              You can still browse the store and manage your cart — checkout
              will reopen soon.
            </p>
          </div>
        )}
        {/* Free delivery progress */}
        <div className="rounded-2xl border border-line bg-white p-4">
          {remaining > 0 ? (
            <p className="text-sm font-semibold text-ink">
              Add {formatPrice(remaining)} more to reach the planned free-delivery threshold ($35) when ordering opens
            </p>
          ) : (
            <p className="text-sm font-semibold text-leaf">
              Your cart is over $35 — planned free delivery when ordering opens.
            </p>
          )}
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progress towards the planned free delivery threshold"
          >
            <div
              className="h-full rounded-full bg-leaf transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ul className="mt-6 divide-y divide-line">
          {lines.map(({ product, qty }) => (
            <li key={product.slug} className="flex gap-4 py-5">
              <Link
                href={`/product/${product.slug}`}
                className="w-24 shrink-0 sm:w-28"
                aria-label={`View ${product.name}`}
              >
                <ProductImage product={product} size="sm" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-ink">
                      <Link
                        href={`/product/${product.slug}`}
                        className="hover:text-brand"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted">
                      {product.category} · {product.unit}
                    </p>
                  </div>
                  <p className="font-bold text-ink">
                    {formatPrice(product.price * qty)}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => setQty(product.slug, qty - 1)}
                      className="px-3 py-1.5 text-base font-bold text-ink hover:text-brand"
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
                      className="px-3 py-1.5 text-base font-bold text-ink hover:text-brand"
                      aria-label={`Increase quantity of ${product.name}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(product.slug)}
                    className="text-sm font-semibold text-brand hover:underline"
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
          className="mt-4 text-sm font-semibold text-muted hover:text-brand hover:underline"
        >
          Clear cart
        </button>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-2xl border border-line bg-white p-6">
        <h2 className="text-lg font-extrabold text-ink">
          Order summary
        </h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd className="font-semibold">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Delivery</dt>
            <dd className="font-semibold">
              {remaining > 0 ? "Calculated at checkout" : "FREE"}
            </dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-base">
            <dt className="font-bold">Total</dt>
            <dd className="font-extrabold">{formatPrice(subtotal)}</dd>
          </div>
        </dl>
        {ORDERS_PAUSED ? (
          <button
            type="button"
            onClick={notifyBuyingLocked}
            aria-disabled="true"
            title="Orders are temporarily paused"
            className="mt-6 block w-full cursor-not-allowed rounded-full bg-[#b9c4cf] px-6 py-3 text-center text-base font-bold text-white"
          >
            Proceed to Checkout 🔒
          </button>
        ) : (
          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-brand px-6 py-3 text-center text-base font-bold text-white hover:bg-brand-dark"
          >
            Proceed to Checkout
          </Link>
        )}
        <Link
          href="/shop"
          className="mt-3 block text-center text-sm font-semibold text-brand hover:underline"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
