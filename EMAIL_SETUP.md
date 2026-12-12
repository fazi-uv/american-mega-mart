# American Mega Mart — Email setup

How store emails work, what is already live, and the two dashboard steps
left for the store owner. No secrets live in this repo — keys go in Vercel
env vars and in the Supabase dashboard only.

## What is built (live)

- **Order emails** — `src/lib/email.ts` + `POST /api/orders`
  (`src/app/api/orders/route.ts`). When an order is placed, two emails go
  out via the Resend API: a confirmation to the customer (order number,
  items, totals, delivery address) and a new-order alert to `ADMIN_EMAIL`.
  Sender: `orders@americanmegamart.com` (env `RESEND_FROM_EMAIL`).
  The route uses the `resend` npm package, which calls
  `POST https://api.resend.com/emails` with `RESEND_API_KEY` as the
  Bearer token. If the key is missing, the order is still accepted and
  the response says `emailSent: false` with the reason — the checkout
  page shows that honestly instead of pretending an email went out.
- **Signup verification** — Supabase Auth (`/signup`, `/login`,
  `/account`, `/auth/confirm`). The verification email is sent by
  Supabase itself. See "Supabase SMTP" below for the recommended setup.
- **Domain** — `americanmegamart.com` is verified in Resend (sending
  enabled, us-east-1). A test email from `orders@americanmegamart.com`
  was delivered successfully on 2026-12-12.

## Remaining step 1 — Vercel: add the Resend key (owner)

Without this, the live store cannot send order emails (the API route
reports `RESEND_API_KEY is not configured`).

1. Resend dashboard → API Keys → copy the key (create one if needed).
2. Vercel → american-mega-mart → Settings → Environment Variables →
   add `RESEND_API_KEY` = the key (all environments), then redeploy
   (Deployments → ⋯ → Redeploy) so the new env var is picked up.
3. Optional: `RESEND_FROM_EMAIL` (default
   `American Mega Mart <orders@americanmegamart.com>`) and `ADMIN_EMAIL`
   (default `Rajputfaraz086@gmail.com`).

Verify: place a test order on the live site — the success screen should
say the confirmation email was sent, and both inboxes should receive one.

## Remaining step 2 — Supabase: custom SMTP via Resend (owner)

**Recommendation: use Supabase custom SMTP, not a custom app-level
verification flow.** Supabase's built-in verification emails are the
secure, standard path (signed links, expiry, rate limits handled by
Supabase). Sending them through Resend's SMTP only changes the delivery
pipe: better deliverability, sent from the store's own verified domain,
and Resend's limits (free tier: 100/day, 3,000/month) instead of
Supabase's shared-SMTP limits. An app-level verification email would
mean re-building token generation, storage, expiry and verification —
more code and more risk for no benefit.

Supabase dashboard → Authentication → Email → SMTP Settings → enable
"Custom SMTP":

| Field         | Value                              |
| ------------- | ---------------------------------- |
| Host          | `smtp.resend.com`                  |
| Port          | `465` (SSL)                        |
| Username      | `resend`                           |
| Password      | Your Resend API key (same as above)|
| Sender email  | `noreply@americanmegamart.com`     |
| Sender name   | `American Mega Mart`               |

Then, same page → "Confirm your SMTP settings" (Supabase sends a test
email). After that, signup verification emails go out from the store's
domain via Resend. No code change is needed — Supabase handles it.

Also check in the same section: **Site URL** =
`https://www.americanmegamart.com`, and **Redirect URLs** includes
`https://www.americanmegamart.com/auth/confirm` (the verification link
landing page). Confirm email template: leave Supabase's default
("Confirm your signup") — it already links to the redirect URL.

## Orders table (optional, one-time)

Run `supabase/migrations/001_orders.sql` once in the Supabase SQL
Editor so orders are also stored in the database. Until then, orders
still go through — the full details travel in the two emails.

## Limits to know

- Resend free tier: 100 emails/day, 3,000/month. Order emails + auth
  emails share that budget; at current volume that is plenty.
- Supabase's default (shared) SMTP is only for testing — do not leave
  the store on it once custom SMTP is set.
