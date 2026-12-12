import Link from "next/link";
import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { removePaymentMethod } from "./actions";

/**
 * Payment Methods — the signed-in customer's saved cards: brand +
 * last 4 digits only (e.g. Visa •••• 4242), with a remove option.
 *
 * No payment method is wired yet (SafePay is not connected, checkout
 * is paused), so this is empty for every customer right now — the
 * page says so honestly and never shows a fake card. When a payment
 * provider is wired, saved cards live in public.payment_methods and
 * appear here automatically.
 */
export default function PaymentMethodsPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
        Payment Methods
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Cards you have saved for faster checkout.
      </p>
      <Suspense
        fallback={
          <p className="mt-6 text-[14.5px] text-muted">
            Loading payment methods…
          </p>
        }
      >
        <PaymentMethodList />
      </Suspense>
    </div>
  );
}

type SavedCard = {
  id: string;
  brand: string;
  last4: string;
  exp_month: number | null;
  exp_year: number | null;
  is_default: boolean;
};

async function PaymentMethodList() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
  if (!supabase || !user?.email) {
    return (
      <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
        <p className="text-[17px] font-bold">
          Sign in to see your payment methods
        </p>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
          Your saved cards are private to your account.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          Sign in
        </Link>
      </div>
    );
  }

  // The table may not exist yet (it is created when a payment provider
  // is wired). A missing table means no saved cards — show the empty
  // state, not an error.
  const { data, error } = await supabase
    .from("payment_methods")
    .select("id,brand,last4,exp_month,exp_year,is_default")
    .eq("customer_email", user.email)
    .order("created_at", { ascending: false });

  const methods: SavedCard[] = error ? [] : ((data ?? []) as SavedCard[]);

  if (methods.length === 0) {
    return (
      <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
        <p className="text-[17px] font-bold">No payment methods saved yet</p>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
          You haven&apos;t saved a card yet. Payment is not set up on the
          store yet — once it is, cards you save at checkout will appear
          here.
        </p>
      </div>
    );
  }

  return (
    <ul className="mt-6 grid max-w-2xl gap-3">
      {methods.map((m) => (
        <li
          key={m.id}
          className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4 shadow-sm"
        >
          <span className="min-w-0">
            <span className="block text-[15px] font-bold">
              {m.brand} •••• {m.last4}
            </span>
            <span className="text-[13.5px] text-muted">
              {m.exp_month && m.exp_year
                ? `Expires ${String(m.exp_month).padStart(2, "0")}/${String(m.exp_year).slice(-2)}`
                : "No expiry on file"}
              {m.is_default ? " · Default" : ""}
            </span>
          </span>
          <form action={removePaymentMethod}>
            <input type="hidden" name="id" value={m.id} />
            <button
              type="submit"
              className="shrink-0 rounded-full border border-line px-4 py-2 text-[13.5px] font-bold text-brand transition hover:bg-[#f4f6f8]"
            >
              Remove
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}
