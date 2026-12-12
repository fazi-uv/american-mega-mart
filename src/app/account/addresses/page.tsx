import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase-server";

/**
 * Addresses — the distinct delivery addresses from the signed-in
 * customer's own orders (real data only). No saved-address book exists
 * yet; addresses appear here once an order is placed.
 *
 * The session read is runtime data, so it lives inside <Suspense>
 * (AddressList) with a static shell, like the /account page.
 */
export default function AddressesPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
        Addresses
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Delivery addresses from your orders.
      </p>
      <Suspense
        fallback={
          <p className="mt-6 text-[14.5px] text-muted">
            Loading addresses…
          </p>
        }
      >
        <AddressList />
      </Suspense>
    </div>
  );
}

async function AddressList() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
  if (!supabase || !user?.email) {
    return (
      <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
        <p className="text-[17px] font-bold">Sign in to see your addresses</p>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
          Your delivery addresses are private to your account.
        </p>
        <a
          href="/login"
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          Sign in
        </a>
      </div>
    );
  }

  const { data } = await supabase
    .from("orders")
    .select("address,city,state,zip")
    .eq("customer_email", user.email)
    .order("created_at", { ascending: false });

  const seen = new Set<string>();
  const addresses: { address: string; city: string; state: string; zip: string }[] =
    [];
  for (const row of data ?? []) {
    const key = [row.address, row.city, row.state, row.zip].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    addresses.push({
      address: String(row.address),
      city: String(row.city),
      state: String(row.state),
      zip: String(row.zip),
    });
  }

  if (addresses.length === 0) {
    return (
      <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
        <p className="text-[17px] font-bold">No saved addresses yet</p>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
          Your delivery addresses will appear here once you place an order.
          Checkout is temporarily paused, so no order has been placed yet.
        </p>
      </div>
    );
  }

  return (
    <ul className="mt-6 grid max-w-2xl gap-3">
      {addresses.map((a) => (
        <li
          key={[a.address, a.city, a.state, a.zip].join("|")}
          className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm"
        >
          <p className="text-[15px] font-bold">{a.address}</p>
          <p className="text-[14px] text-muted">
            {a.city}, {a.state} {a.zip}
          </p>
        </li>
      ))}
    </ul>
  );
}
