import Link from "next/link";
import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import {
  formatMoney,
  formatOrderStatus,
  ORDER_STATUS_STEPS,
} from "@/lib/orders";

type OrderItem = {
  slug?: string;
  name?: string;
  price?: number;
  qty?: number;
  unit?: string;
};

/**
 * Order detail — the full order: products, quantities, prices,
 * delivery address, status. Only the signed-in customer who placed
 * it can see it (order_number + their own email).
 *
 * Order numbers are not known at build time. Cache Components
 * requires at least one static param, so the build prerenders one
 * placeholder path (never linked, renders the not-found state);
 * every real order renders on demand (dynamicParams default).
 */
export function generateStaticParams() {
  return [{ orderNumber: "AMM-00000000-0000" }];
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <Link
        href="/account/orders"
        className="text-[14px] font-semibold text-navy hover:underline"
      >
        ← All orders
      </Link>
      <Suspense
        fallback={
          <p className="mt-6 text-[14.5px] text-muted">
            Loading order details…
          </p>
        }
      >
        <OrderDetail params={params} />
      </Suspense>
    </div>
  );
}

async function OrderDetail({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const decoded = decodeURIComponent(orderNumber);
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
  if (!supabase || !user?.email) {
    return (
      <>
        <h1 className="mt-3 font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
          Order {decoded}
        </h1>
        <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
          <p className="text-[17px] font-bold">Sign in to see this order</p>
          <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
            Order details are private to the account that placed the order.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
          >
            Sign in
          </Link>
        </div>
      </>
    );
  }

  const { data } = await supabase
    .from("orders")
    .select(
      "order_number,created_at,total,subtotal,delivery_fee,email_sent,customer_name,customer_email,address,city,state,zip,items,status",
    )
    .eq("order_number", decoded)
    .eq("customer_email", user.email)
    .maybeSingle();

  if (!data) {
    return (
      <>
        <h1 className="mt-3 font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
          Order {decoded}
        </h1>
        <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center shadow-sm">
          <p className="text-[17px] font-bold">Order not found</p>
          <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-muted">
            There is no order with this number on your account.
          </p>
          <Link
            href="/account/orders"
            className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
          >
            Back to My Orders
          </Link>
        </div>
      </>
    );
  }

  const items: OrderItem[] = Array.isArray(data.items)
    ? (data.items as OrderItem[])
    : [];
  const placedOn = new Date(String(data.created_at)).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "short", day: "numeric" },
  );

  // The order's real status, straight from the row. The timeline below
  // shows Placed (with its real date) plus where the order stands now;
  // steps after the current one are "Not yet" — no dates are invented,
  // because the table stores only the current status.
  const statusNorm = String(
    (data as { status?: unknown }).status ?? "placed",
  )
    .trim()
    .toLowerCase();
  const stepIdx = (ORDER_STATUS_STEPS as readonly string[]).indexOf(
    statusNorm,
  );
  const isCancelled = statusNorm === "cancelled";

  return (
    <>
      <h1 className="mt-3 font-display text-[28px] font-bold uppercase leading-tight sm:text-[32px]">
        Order {String(data.order_number)}
      </h1>
      <div className="mt-6 grid max-w-2xl gap-4">
      <div className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
        <p className="flex flex-wrap items-center justify-between gap-2 text-[15px] font-bold">
          <span>
            Status:{" "}
            <span className="inline-block rounded-full bg-navy px-2.5 py-0.5 text-[12px] font-bold text-white">
              {formatOrderStatus(statusNorm)}
            </span>
          </span>
          <span>{placedOn}</span>
        </p>
        <p className="mt-1 text-[13.5px] text-muted">
          {data.email_sent
            ? "Confirmation email sent to " + String(data.customer_email)
            : "Confirmation email pending"}
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
        <h2 className="text-[15px] font-bold uppercase tracking-wide">
          Status timeline
        </h2>
        <ol className="mt-3 space-y-3">
          {ORDER_STATUS_STEPS.map((step, i) => {
            // When cancelled, only Placed happened — the later steps never
            // ran, so they are not shown; Cancelled gets its own row below.
            if (isCancelled && i > 0) return null;
            const label = formatOrderStatus(step);
            const isPlaced = i === 0;
            const isCurrent = !isCancelled && stepIdx === i;
            const isDone = isPlaced || (stepIdx >= 0 && i < stepIdx);
            const note = isPlaced
              ? placedOn
              : isCurrent
                ? "Current status"
                : isDone
                  ? "Reached"
                  : "Not yet";
            return (
              <li key={step} className="flex items-center gap-3 text-[14.5px]">
                <span
                  aria-hidden="true"
                  className={`flex h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                    isDone || isCurrent
                      ? "border-navy bg-navy"
                      : "border-line bg-white"
                  }`}
                />
                <span
                  className={`font-semibold ${isDone || isCurrent ? "" : "text-muted"}`}
                >
                  {label}
                </span>
                <span className="ml-auto shrink-0 text-[13px] text-muted">
                  {note}
                </span>
              </li>
            );
          })}
          {isCancelled && (
            <li className="flex items-center gap-3 text-[14.5px]">
              <span
                aria-hidden="true"
                className="flex h-3.5 w-3.5 shrink-0 rounded-full border-2 border-brand bg-brand"
              />
              <span className="font-semibold">Cancelled</span>
              <span className="ml-auto shrink-0 text-[13px] text-muted">
                Current status
              </span>
            </li>
          )}
          {stepIdx === -1 && !isCancelled && (
            <li className="flex items-center gap-3 text-[14.5px]">
              <span
                aria-hidden="true"
                className="flex h-3.5 w-3.5 shrink-0 rounded-full border-2 border-navy bg-navy"
              />
              <span className="font-semibold">
                {formatOrderStatus(statusNorm)}
              </span>
              <span className="ml-auto shrink-0 text-[13px] text-muted">
                Current status
              </span>
            </li>
          )}
        </ol>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">
          Delivery takes 3 days. If anything looks wrong with this order,
          email orders@americanmegamart.com with the order number.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
        <h2 className="text-[15px] font-bold uppercase tracking-wide">
          Items ({items.length})
        </h2>
        {items.length === 0 ? (
          <p className="mt-2 text-[14px] text-muted">
            No item details were saved for this order.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {items.map((it, i) => {
              const qty = Number(it.qty ?? 0);
              const price = Number(it.price ?? 0);
              return (
                <li
                  key={it.slug ?? `${it.name}-${i}`}
                  className="flex items-center justify-between gap-3 py-2.5 text-[14.5px]"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">
                      {it.name ?? "Product"}
                    </span>
                    <span className="text-[13px] text-muted">
                      {qty} × {formatMoney(price)}
                      {it.unit ? ` · ${it.unit}` : ""}
                    </span>
                  </span>
                  <span className="shrink-0 font-bold">
                    {formatMoney(qty * price)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <dl className="mt-3 space-y-1 border-t border-line pt-3 text-[14.5px]">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd className="font-semibold">
              {formatMoney(Number(data.subtotal ?? 0))}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Delivery</dt>
            <dd className="font-semibold">
              {data.delivery_fee === null || data.delivery_fee === undefined
                ? "To be confirmed"
                : formatMoney(Number(data.delivery_fee))}
            </dd>
          </div>
          <div className="flex justify-between text-[16px] font-bold">
            <dt>Total</dt>
            <dd>{formatMoney(Number(data.total ?? 0))}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
        <h2 className="text-[15px] font-bold uppercase tracking-wide">
          Delivery address
        </h2>
        <p className="mt-2 text-[14.5px] font-semibold">
          {String(data.customer_name)}
        </p>
        <p className="text-[14.5px] text-muted">
          {String(data.address)}
          <br />
          {String(data.city)}, {String(data.state)} {String(data.zip)}
        </p>
      </div>
    </div>
    </>
  );
}
