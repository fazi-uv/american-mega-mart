# American Mega Mart — Full Plan (Next.js)

Store: USA general mart — NOT grocery-only: many categories (Groceries, Food & Drinks, Pet Food, Household, Personal Care, Baby & Kids, Electronics, Fashion, Beauty, Home & Living, Sports, Books), like the Novella reference Faraz sent.
Name: American Mega Mart | Domain: americanmegamart.com (available, Cloudflare $11.17/yr)
Stack: Next.js (App Router, TypeScript) + Tailwind CSS. Hosting: Vercel. Payments: SafePay.

## Step 0 — Scaffold (aaj raat, chal raha hai)
Next.js project in ~/workspace/american-megamart/ — homepage, shop page (filters + search),
product detail page, cart (localStorage), checkout page (placeholder — SafePay links later),
starter catalog of ~24 grocery/daily-use products with USD prices.

## Step 1 — Domain
Buy americanmegamart.com on Cloudflare ($11.17/yr, cheapest of the 3 registrars checked).
Needs Faraz's go-ahead + payment route. Then connect domain to Vercel.

## Step 2 — Hosting & deploy
Vercel (free Hobby tier to start, same as Fragrances In) + GitHub repo fazi-uv/american-megamart.
Auto-deploy on every push to main.

## Step 3 — Real products
Faraz gives product list + prices + photos (or stock images as fallback).
Categories, stock status, descriptions, SEO titles.

## Step 4 — Payments (SafePay)
SafePay checkout integration (payment links first, then checkout flow).
USA customers pay by card; money lands in Pakistani bank next working day.
Fee: international cards 3.2% + Rs 30 per order, no setup fee.
Verify with a test order before launch. (Stripe / Shop Pay do NOT work for Pakistani merchants.)

## Step 5 — Delivery / fulfillment (biggest open question)
Who ships products to USA customers? Options: US supplier/wholesaler dropshipping,
or a US warehouse/3PL. Needs Faraz's decision — no orders can run without this.

## Step 6 — Launch
SEO basics (metadata, sitemap), Google Shopping / Business, social pages.
Launch with first 10–20 real products, then grow the catalog gradually.

## Step 7 — Long term
More products, Spanish language version, offers/discounts, customer reviews,
repeat-customer features.

## Deployment plan (2026-12-12)
1. Next.js scaffold — DONE (build passes, 32 pages).
2. GitHub repo — push code (repo under fazi-uv).
3. Vercel — connect repo, free Hobby tier, auto-deploy on every push; connect americanmegamart.com (DNS).
4. Database — DECIDED by Faraz 2026-12-12 03:05 PKT: Supabase (Postgres; free 500MB DB + 50k MAU; Pro $25/mo). **Integration prepared 2026-12-12:** migration `supabase/migrations/001_init.sql`, seed `supabase/seed.sql` (16 categories, 90 products), client `src/lib/supabase.ts`, `/shop` reads from Supabase with local-catalog fallback; `.env.example` + `SUPABASE_SETUP.md` written. **Faraz still has to:** create the Supabase project himself (supabase.com, GitHub sign-in), run the migration + seed in the SQL editor, copy URL + anon key into `.env.local` (and into Vercel env vars at deploy).
5. SafePay checkout wiring + real products, then launch.

## Costs recap
- Domain: ~$11.17/yr | Hosting: Vercel free tier to start | Next.js: free
- WooCommerce/Hostinger route was discussed and REJECTED by Faraz (2026-12-12) — Next.js chosen.
- Per-order cost: SafePay 3.2% + Rs 30 only. No monthly platform fee.
