"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

/**
 * CHECKOUT PLACEHOLDER — no real payments are wired here.
 * SafePay payment links will be added later (see the notice box below).
 * This form collects nothing sensitive and processes no payment.
 */
export default function CheckoutClient() {
  const { lines, subtotal, clear } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (lines.length === 0 && !submitted) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <p className="text-lg font-bold text-slate-900">Nothing to check out</p>
        <p className="mt-1 text-sm text-slate-600">
          Your cart is empty. Add some products first.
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

  if (submitted) {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <p className="text-xl font-extrabold text-emerald-800">
          Details saved — checkout is coming soon
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-emerald-900">
          Thanks! Your delivery details were noted, but no order was placed
          and no payment was taken. Online payments (SafePay) are not live
          yet — we will email you as soon as checkout opens.
        </p>
        <button
          type="button"
          onClick={() => {
            clear();
            setSubmitted(false);
          }}
          className="mt-5 rounded-full bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800"
        >
          Back to Shopping
        </button>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-red-700 focus:ring-2 focus:ring-red-100";

  return (
    <div className="mt-8">
      {/* SafePay placeholder notice */}
      <div
        className="rounded-2xl border border-amber-300 bg-amber-50 p-5"
        role="note"
      >
        <p className="font-extrabold text-amber-900">
          Payments coming soon — SafePay integration pending
        </p>
        <p className="mt-1 text-sm leading-relaxed text-amber-900">
          Checkout is a placeholder for now. SafePay payment links will be
          wired here later: USA customers will pay by card, and the money
          lands in our Pakistani bank the next working day (SafePay fee:
          3.2% + Rs 30 per order). Do not enter any card details on this page
          — none are collected.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-2">
          <h2 className="text-lg font-extrabold text-slate-900">
            Delivery details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="co-name" className="text-sm font-semibold">
                Full name
              </label>
              <input id="co-name" required placeholder="Jane Smith" className={inputCls} />
            </div>
            <div>
              <label htmlFor="co-email" className="text-sm font-semibold">
                Email
              </label>
              <input
                id="co-email"
                type="email"
                required
                placeholder="jane@example.com"
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="co-phone" className="text-sm font-semibold">
                Phone
              </label>
              <input id="co-phone" type="tel" placeholder="(555) 123-4567" className={inputCls} />
            </div>
            <div>
              <label htmlFor="co-address" className="text-sm font-semibold">
                Street address
              </label>
              <input id="co-address" required placeholder="123 Main St" className={inputCls} />
            </div>
            <div>
              <label htmlFor="co-city" className="text-sm font-semibold">
                City
              </label>
              <input id="co-city" required placeholder="Houston" className={inputCls} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-state" className="text-sm font-semibold">
                  State
                </label>
                <input id="co-state" required placeholder="TX" maxLength={2} className={inputCls} />
              </div>
              <div>
                <label htmlFor="co-zip" className="text-sm font-semibold">
                  ZIP
                </label>
                <input id="co-zip" required placeholder="77001" className={inputCls} />
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="rounded-full bg-red-700 px-6 py-3 text-base font-bold text-white hover:bg-red-800"
          >
            Save Details (No Payment Taken)
          </button>
          <p className="text-xs text-slate-500">
            By saving, you agree we may contact you when online checkout opens.
            No payment is processed on this page.
          </p>
        </form>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-extrabold text-slate-900">
            Order summary
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map(({ product, qty }) => (
              <li key={product.slug} className="flex justify-between gap-3">
                <span className="text-slate-600">
                  {product.name} × {qty}
                </span>
                <span className="font-semibold">
                  {formatPrice(product.price * qty)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-base">
            <span className="font-bold">Total</span>
            <span className="font-extrabold">{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Delivery is free on orders over $35. Payment method will be
            SafePay (card) once checkout goes live.
          </p>
        </aside>
      </div>
    </div>
  );
}
