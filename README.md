# American Mega Mart

USA general mart — groceries + daily-use items, built with **Next.js (App Router, TypeScript) + Tailwind CSS**.

- **Store:** American Mega Mart
- **Domain:** americanmegamart.com (bought by the owner; not connected yet)
- **Payments:** SafePay — **not wired yet** (checkout is a placeholder, see below)

## Run it locally

```bash
npm install
npm run dev        # dev server at http://localhost:3000
npm run build      # production build (must pass with zero errors)
npm start          # serve the production build
```

Requires Node 18+ (tested on Node 24).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage — hero, category tiles, best sellers, trust badges |
| `/shop` | All products, with category filters, live search and sorting (`?category=`, `?q=`, `?sort=`) |
| `/product/[slug]` | Product detail — price, rating, quantity, add to cart, related products |
| `/cart` | Cart — quantities, remove, free-delivery progress ($35 threshold) |
| `/checkout` | **Placeholder only** — delivery-details form, no payment taken |

## Catalog

24 starter products with USD prices in `src/lib/products.ts`, across 5 categories:
Groceries, Dairy & Eggs, Beverages, Household, Personal Care.

Product art is a styled gradient placeholder (category colour + product initial) —
no external image URLs, so nothing can break. Real product photos replace
`src/components/ProductArt.tsx` later.

## Cart

React context (`src/lib/cart.tsx`), persisted to `localStorage` (`amm-cart-v1`),
so the cart survives reloads. Header shows a live item-count badge.

## Checkout / payments — PLACEHOLDER

Checkout collects delivery details only and shows a "coming soon" confirmation.
**No payment is processed.** The page carries a clear notice that SafePay
payment links will be wired here later (USA customers pay by card, 3.2% + Rs 30
per order; money lands in the Pakistani bank next working day). Do not enter
real card details — none are collected.

## SEO

- Per-page metadata (title template, descriptions, OpenGraph) with
  `metadataBase: https://americanmegamart.com`
- Semantic HTML (`header` / `nav` / `main` / `footer`, one `h1` per page)
- Clean URLs: `/shop`, `/product/basmati-rice-5lb`
- Static prerendering (32 pages); shop filters stream via Suspense

## Deploy (not done yet)

Not deployed anywhere. Next step when the owner says go: push to GitHub
(`fazi-uv/american-megamart`), deploy on Vercel (Hobby tier), connect
americanmegamart.com via DNS. See `PLAN.md` for the full plan.
