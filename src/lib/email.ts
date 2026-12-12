import { Resend } from "resend";
import { formatMoney, type OrderDetails } from "./orders";

/**
 * Order emails via Resend (free tier: 3,000 emails/month).
 *
 * - RESEND_API_KEY must be set in Vercel env vars (Faraz adds it after
 *   creating a Resend account). NEVER hardcode the key.
 * - From address defaults to orders@americanmegamart.com. Resend only
 *   delivers from that domain once it is verified in Resend (SPF/DKIM
 *   DNS records) — until then sending fails and the API route reports
 *   emailSent: false instead of crashing.
 * - ADMIN_EMAIL is where new-order alerts go (Faraz's inbox).
 */

export function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

export const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ??
  "American Mega Mart <orders@americanmegamart.com>";

export const ADMIN_EMAIL =
  process.env.ADMIN_EMAIL ?? "Rajputfaraz086@gmail.com";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function itemsRowsHtml(order: OrderDetails): string {
  return order.items
    .map(
      (it) => `<tr>
        <td style="padding:8px 0;border-bottom:1px solid #e5e7eb;">${escapeHtml(it.name)}<br><span style="color:#6b7280;font-size:13px;">${escapeHtml(it.unit)} &times; ${it.qty}</span></td>
        <td style="padding:8px 0;border-bottom:1px solid #e5e7eb;text-align:right;">${formatMoney(it.price * it.qty)}</td>
      </tr>`,
    )
    .join("");
}

function itemsText(order: OrderDetails): string {
  return order.items
    .map((it) => `- ${it.name} (${it.unit}) x ${it.qty} — ${formatMoney(it.price * it.qty)}`)
    .join("\n");
}

function deliveryLine(order: OrderDetails): string {
  return order.deliveryFee === null
    ? "To be confirmed"
    : order.deliveryFee === 0
      ? "FREE"
      : formatMoney(order.deliveryFee);
}

/** Confirmation email to the customer. */
export function customerOrderEmail(order: OrderDetails) {
  const subject = `Your American Mega Mart order ${order.orderNumber} is confirmed`;
  const text = `Hi ${order.name},

Thank you for shopping at American Mega Mart! Your order ${order.orderNumber} is confirmed.

Your items:
${itemsText(order)}

Subtotal: ${formatMoney(order.subtotal)}
Delivery: ${deliveryLine(order)}
Total: ${formatMoney(order.total)}

Deliver to:
${order.name}
${order.address}
${order.city}, ${order.state} ${order.zip}

No payment has been taken yet. We will contact you at ${order.email} to arrange payment (SafePay card payments are coming soon).

Questions? Reply to this email or visit https://www.americanmegamart.com

American Mega Mart
https://www.americanmegamart.com`;
  const html = `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#111827;line-height:1.5;max-width:560px;margin:0 auto;padding:24px;">
<h1 style="font-size:22px;margin:0 0 8px;">Thank you, ${escapeHtml(order.name)}!</h1>
<p>Your order <strong>${escapeHtml(order.orderNumber)}</strong> is confirmed. No payment has been taken yet — we will contact you at ${escapeHtml(order.email)} to arrange payment (SafePay card payments are coming soon).</p>
<h2 style="font-size:16px;margin:24px 0 8px;">Your items</h2>
<table style="width:100%;border-collapse:collapse;">${itemsRowsHtml(order)}</table>
<p style="margin:16px 0 0;">Subtotal: <strong>${formatMoney(order.subtotal)}</strong><br>Delivery: <strong>${deliveryLine(order)}</strong><br>Total: <strong>${formatMoney(order.total)}</strong></p>
<h2 style="font-size:16px;margin:24px 0 8px;">Deliver to</h2>
<p style="margin:0;">${escapeHtml(order.name)}<br>${escapeHtml(order.address)}<br>${escapeHtml(order.city)}, ${escapeHtml(order.state)} ${escapeHtml(order.zip)}</p>
<p style="color:#6b7280;font-size:13px;margin-top:24px;">Questions? Reply to this email or visit <a href="https://www.americanmegamart.com">americanmegamart.com</a>.<br>American Mega Mart</p>
</body></html>`;
  return { subject, text, html };
}

/** New-order alert to Faraz. */
export function adminOrderEmail(order: OrderDetails) {
  const subject = `New order ${order.orderNumber} — ${formatMoney(order.total)} — American Mega Mart`;
  const text = `New order ${order.orderNumber} (${order.createdAt})

Customer:
${order.name}
${order.email}${order.phone ? `\n${order.phone}` : ""}
${order.address}
${order.city}, ${order.state} ${order.zip}

Items:
${itemsText(order)}

Subtotal: ${formatMoney(order.subtotal)}
Delivery: ${deliveryLine(order)}
Total: ${formatMoney(order.total)}

No payment taken yet — SafePay coming soon.`;
  const html = `<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;color:#111827;line-height:1.5;max-width:560px;margin:0 auto;padding:24px;">
<h1 style="font-size:20px;margin:0 0 8px;">New order ${escapeHtml(order.orderNumber)}</h1>
<p>Total: <strong>${formatMoney(order.total)}</strong> &middot; ${escapeHtml(order.createdAt)}</p>
<h2 style="font-size:16px;margin:24px 0 8px;">Customer</h2>
<p style="margin:0;">${escapeHtml(order.name)}<br>${escapeHtml(order.email)}${order.phone ? `<br>${escapeHtml(order.phone)}` : ""}<br>${escapeHtml(order.address)}<br>${escapeHtml(order.city)}, ${escapeHtml(order.state)} ${escapeHtml(order.zip)}</p>
<h2 style="font-size:16px;margin:24px 0 8px;">Items</h2>
<table style="width:100%;border-collapse:collapse;">${itemsRowsHtml(order)}</table>
<p style="margin:16px 0 0;">Subtotal: <strong>${formatMoney(order.subtotal)}</strong><br>Delivery: <strong>${deliveryLine(order)}</strong><br>Total: <strong>${formatMoney(order.total)}</strong></p>
<p style="color:#6b7280;font-size:13px;margin-top:24px;">No payment taken yet — SafePay coming soon.</p>
</body></html>`;
  return { subject, text, html };
}

export interface EmailSendResult {
  customerSent: boolean;
  adminSent: boolean;
  error: string | null;
}

/** Sends both order emails. Never throws — failures are reported, not fatal. */
export async function sendOrderEmails(
  order: OrderDetails,
): Promise<EmailSendResult> {
  const resend = getResend();
  if (!resend) {
    return {
      customerSent: false,
      adminSent: false,
      error: "RESEND_API_KEY is not configured",
    };
  }
  const customer = customerOrderEmail(order);
  const admin = adminOrderEmail(order);
  let customerSent = false;
  let adminSent = false;
  let error: string | null = null;
  try {
    const c = await resend.emails.send({
      from: FROM_EMAIL,
      to: order.email,
      subject: customer.subject,
      html: customer.html,
      text: customer.text,
    });
    if (c.error) {
      error = `customer email: ${c.error.message}`;
    } else {
      customerSent = true;
    }
  } catch (e) {
    error = `customer email: ${e instanceof Error ? e.message : "send failed"}`;
  }
  try {
    const a = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: admin.subject,
      html: admin.html,
      text: admin.text,
    });
    if (a.error) {
      error = error
        ? `${error}; admin email: ${a.error.message}`
        : `admin email: ${a.error.message}`;
    } else {
      adminSent = true;
    }
  } catch (e) {
    const msg = `admin email: ${e instanceof Error ? e.message : "send failed"}`;
    error = error ? `${error}; ${msg}` : msg;
  }
  return { customerSent, adminSent, error };
}
