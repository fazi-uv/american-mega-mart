"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, type Product } from "@/lib/products";
import { ORDERS_PAUSED, notifyBuyingLocked } from "@/lib/store";
import ProductImage from "./ProductImage";

function badgeClass(badge: NonNullable<Product["badge"]>): string {
  if (badge === "Sale") return "bg-brand text-white";
  if (badge === "Best Seller") return "bg-leaf text-white";
  return "bg-amber text-[#231a00]";
}

export default function ProductCard({ product }: { product: Product }) {
  const { add, setQty, lines } = useCart();
  const [liked, setLiked] = useState(false);

  const inCart = lines.find((l) => l.product.slug === product.slug)?.qty ?? 0;
  const isEbt = product.category === "EBT-Eligible";

  return (
    <article className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-white text-ink shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/3] bg-[#eef1f4]">
        <Link
          href={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          <ProductImage product={product} />
        </Link>
        {product.badge && (
          <span
            className={`absolute left-2.5 top-2.5 rounded-full px-[9px] py-1 text-[12.5px] font-extrabold ${badgeClass(product.badge)}`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-label={`Save ${product.name}`}
          aria-pressed={liked}
          className={`absolute right-2 top-2 flex h-[38px] w-[38px] items-center justify-center rounded-full border-0 bg-white/90 text-[17px] ${
            liked ? "text-brand" : "text-[#7a8a99]"
          }`}
        >
          ♥
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-[5px] p-[13px_14px_14px]">
        <span className="text-xs font-bold uppercase tracking-[0.07em] text-leaf">
          {product.category}
        </span>
        <h3 className="text-[16.5px] font-bold leading-[1.25]">
          <Link
            href={`/product/${product.slug}`}
            className="hover:text-brand"
          >
            {product.name}
          </Link>
        </h3>
        <span className="text-[13px] text-muted">{product.unit}</span>
        {isEbt && (
          <span className="inline-block self-start rounded-full bg-leaf-bg px-2 py-[3px] text-[11.5px] font-extrabold uppercase tracking-[0.05em] text-leaf">
            EBT Eligible
          </span>
        )}
        <p
          className="flex flex-wrap items-center gap-x-1 text-sm tracking-[1px] text-amber"
          aria-label={`Rated ${product.rating} out of 5`}
        >
          <span className="whitespace-nowrap">
            {"★".repeat(Math.round(product.rating))}
            {"☆".repeat(5 - Math.round(product.rating))}
          </span>
          <span className="whitespace-nowrap text-[13px] tracking-normal text-muted">
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2 pt-1.5">
          <span className="font-display text-[22px] font-bold leading-none sm:text-[26px]">
            {formatPrice(product.price)}
          </span>
          {ORDERS_PAUSED ? (
            <button
              type="button"
              onClick={notifyBuyingLocked}
              aria-disabled="true"
              title="Orders are temporarily paused"
              className="min-h-[38px] w-full cursor-not-allowed whitespace-nowrap rounded-full bg-[#b9c4cf] px-[18px] py-2 text-[14px] font-bold text-white sm:min-h-[42px] sm:w-auto sm:py-2.5 sm:text-[14.5px]"
              aria-label={`Add ${product.name} to cart (unavailable — orders paused)`}
            >
              Add to Cart 🔒
            </button>
          ) : inCart === 0 ? (
            <button
              type="button"
              onClick={() => add(product)}
              className="min-h-[38px] w-full whitespace-nowrap rounded-full bg-brand px-[18px] py-2 text-[14px] font-bold text-white transition hover:bg-brand-dark sm:min-h-[42px] sm:w-auto sm:py-2.5 sm:text-[14.5px]"
              aria-label={`Add ${product.name} to cart`}
            >
              Add +
            </button>
          ) : (
            <span className="inline-flex w-full items-center justify-center gap-0.5 rounded-full bg-[#eef1f4] p-[3px] sm:w-auto">
              <button
                type="button"
                onClick={() => setQty(product.slug, inCart - 1)}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-[17px] font-extrabold"
                aria-label={`Decrease quantity of ${product.name}`}
              >
                −
              </button>
              <b className="min-w-6 text-center text-[15px]">{inCart}</b>
              <button
                type="button"
                onClick={() => setQty(product.slug, inCart + 1)}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-[17px] font-extrabold"
                aria-label={`Increase quantity of ${product.name}`}
              >
                +
              </button>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
