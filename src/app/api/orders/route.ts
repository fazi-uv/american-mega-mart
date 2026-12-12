import { NextResponse } from "next/server";
import { parseZip } from "@/lib/delivery";
import { sendOrderEmails } from "@/lib/email";
import {
  calcDeliveryFee,
  generateOrderNumber,
  type CustomerDetails,
  type OrderDetails,
  type OrderItem,
} from "@/lib/orders";
import { ORDERS_PAUSED } from "@/lib/store";
import { getSupabaseAdmin, getSupabaseClient } from "@/lib/supabase";

/**
 * POST /api/orders — place an order (no payment yet; SafePay comes later).
 *
 * Body: { customer: CustomerDetails, items: OrderItem[], subtotal: number }
 * - Validates everything server-side; bad input -> 400.
 * - Tries to store the order in Supabase `orders` (see
 *   supabase/migrations/001_orders.sql). Storage is best-effort: if the
 *   table or keys are missing, the order still goes through via email.
 * - Sends two emails via Resend (customer confirmation + admin alert).
 *   If RESEND_API_KEY is not set, the order is still accepted and the
 *   response says emailSent: false with the reason — the checkout page
 *   shows that honestly instead of pretending an email went out.
 */
export async function POST(req: Request) {
  // Buying lock: no order can be placed while ORDERS_PAUSED is true,
  // even by calling this route directly.
  if (ORDERS_PAUSED) {
    return NextResponse.json(
      { ok: false, error: "Orders are temporarily paused — coming soon" },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const { customer, items, subtotal } = (body ?? {}) as {
    customer?: Partial<CustomerDetails>;
    items?: Partial<OrderItem>[];
    subtotal?: unknown;
  };

  const emailOk =
    typeof customer?.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim());
  if (!customer?.name?.trim()) {
    return NextResponse.json({ ok: false, error: "Full name is required" }, { status: 400 });
  }
  if (!emailOk) {
    return NextResponse.json({ ok: false, error: "A valid email address is required" }, { status: 400 });
  }
  const customerEmail = (customer.email as string).trim().toLowerCase();
  if (!customer?.address?.trim() || !customer?.city?.trim()) {
    return NextResponse.json({ ok: false, error: "Street address and city are required" }, { status: 400 });
  }
  if (!customer?.state || !/^[A-Za-z]{2}$/.test(customer.state.trim())) {
    return NextResponse.json({ ok: false, error: "State must be 2 letters (e.g. TX)" }, { status: 400 });
  }
  const zip5 = parseZip(customer?.zip ?? "");
  if (!zip5) {
    return NextResponse.json({ ok: false, error: "A valid 5-digit ZIP code is required" }, { status: 400 });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ ok: false, error: "Order must contain at least one item" }, { status: 400 });
  }
  const cleanItems: OrderItem[] = [];
  for (const it of items) {
    if (
      typeof it?.slug !== "string" ||
      typeof it?.name !== "string" ||
      typeof it?.price !== "number" ||
      typeof it?.qty !== "number" ||
      it.qty < 1 ||
      it.qty > 99 ||
      it.price < 0
    ) {
      return NextResponse.json({ ok: false, error: "Invalid item in order" }, { status: 400 });
    }
    cleanItems.push({
      slug: it.slug,
      name: it.name,
      price: it.price,
      qty: Math.floor(it.qty),
      unit: typeof it.unit === "string" ? it.unit : "",
    });
  }
  const computedSubtotal = cleanItems.reduce((s, it) => s + it.price * it.qty, 0);
  if (typeof subtotal !== "number" || Math.abs(subtotal - computedSubtotal) > 0.01) {
    return NextResponse.json({ ok: false, error: "Subtotal does not match items" }, { status: 400 });
  }

  const deliveryFee = calcDeliveryFee(computedSubtotal);
  const order: OrderDetails = {
    orderNumber: generateOrderNumber(),
    name: customer.name.trim(),
    email: customerEmail,
    phone: (customer.phone ?? "").trim(),
    address: customer.address.trim(),
    city: customer.city.trim(),
    state: customer.state.trim().toUpperCase(),
    zip: zip5,
    items: cleanItems,
    subtotal: computedSubtotal,
    deliveryFee,
    total: computedSubtotal + (deliveryFee ?? 0),
    createdAt: new Date().toISOString(),
  };

  // Best-effort storage in Supabase (needs the `orders` table + a key).
  let dbSaved = false;
  try {
    const db = getSupabaseAdmin() ?? getSupabaseClient();
    if (db) {
      const { error } = await db.from("orders").insert({
        order_number: order.orderNumber,
        customer_name: order.name,
        customer_email: order.email,
        customer_phone: order.phone || null,
        address: order.address,
        city: order.city,
        state: order.state,
        zip: order.zip,
        items: order.items,
        subtotal: order.subtotal,
        delivery_fee: order.deliveryFee,
        total: order.total,
        email_sent: false,
        created_at: order.createdAt,
        // The live orders table also carries the older hand-made columns
        // (status, subtotal_usd, total_usd, delivery_address) — keep them
        // in sync so both column sets stay correct.
        status: "placed",
        subtotal_usd: order.subtotal,
        total_usd: order.total,
        delivery_address: `${order.address}, ${order.city}, ${order.state} ${order.zip}`,
      });
      if (!error) dbSaved = true;
      else console.error("[orders] Supabase insert failed:", error.message);
    }
  } catch (e) {
    console.error("[orders] Supabase insert threw:", e);
  }

  const email = await sendOrderEmails(order);

  // Mark the stored row once emails are out (best-effort, same as above).
  if (dbSaved && (email.customerSent || email.adminSent)) {
    try {
      const db = getSupabaseAdmin() ?? getSupabaseClient();
      await db
        ?.from("orders")
        .update({ email_sent: true })
        .eq("order_number", order.orderNumber);
    } catch {
      // Non-fatal.
    }
  }

  return NextResponse.json({
    ok: true,
    orderNumber: order.orderNumber,
    emailSent: email.customerSent && email.adminSent,
    customerEmailSent: email.customerSent,
    adminEmailSent: email.adminSent,
    emailError: email.error,
    dbSaved,
  });
}
