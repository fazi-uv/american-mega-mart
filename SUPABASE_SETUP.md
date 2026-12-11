# Supabase setup — American Mega Mart

Database decision: **Supabase (Postgres)**. The store is already wired for
it: `/shop` reads products from Supabase when the keys below are set, and
falls back to the local starter catalog (`src/lib/products.ts`) when they
are not — so the site builds and runs either way.

Faraz has to do these steps himself (they need his own sign-in). No account
or project has been created yet.

## 1. Create a Supabase account + project

1. Go to https://supabase.com and click **Start your project**.
2. Sign up with **GitHub** (same GitHub account as the store repo: `fazi-uv`).
3. Click **New project**, pick any name (e.g. `american-mega-mart`) and a
   database password — **save that password somewhere safe**, Supabase will
   not show it again.
4. Choose the region closest to US customers (e.g. **US East — N. Virginia**).
5. Wait ~2 minutes while the project is created. Free plan is enough to start.

## 2. Create the tables (run the migration)

1. In the Supabase dashboard, open **SQL Editor** (left sidebar) → **New query**.
2. Open the file `supabase/migrations/001_init.sql` from this repo, copy the
   whole file, paste it into the SQL editor, and click **Run**.
3. It creates 5 tables — `categories`, `products`, `customers`, `orders`,
   `order_items` — plus indexes and Row Level Security:
   - anyone can **read** products + categories (the public catalog);
   - customers, orders and order items can only be touched with the
     **service_role** key from server-side code.

## 3. Load the starter catalog (run the seed)

1. Still in the SQL Editor → **New query**.
2. Open `supabase/seed.sql`, copy the whole file, paste, and click **Run**.
3. It inserts the 16 categories and all 90 starter products (the same ones
   already in `src/lib/products.ts`). Safe to re-run — it upserts by slug.

Check it worked: open **Table Editor** → `products` — you should see 90 rows.

## 4. Copy the API keys into the store

1. In Supabase: **Project Settings** (gear icon) → **API**.
2. Copy the **Project URL** and the **anon `public`** key.
3. In the project folder, copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL` = the Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = the anon public key
   - Leave `SUPABASE_SERVICE_ROLE_KEY` empty for now (only needed later,
     for admin/order writes from server code — never put it in a
     `NEXT_PUBLIC_*` variable and never commit `.env.local`).
4. Restart the dev server (`npm run dev`) or rebuild (`npm run build`).

## 5. Verify the store is reading from Supabase

- Open http://localhost:3000/shop — the same 90 products should show.
- Change a price in the Supabase Table Editor (e.g. Basmati Rice), refresh
  `/shop` — the new price should appear. That proves the live connection.
- If you remove the keys from `.env.local`, the shop falls back to the
  local catalog automatically.

## 6. Vercel (when deploying)

Add the same two variables in the Vercel dashboard: project →
**Settings → Environment Variables** → add `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY` (Production + Preview), then redeploy.
`SUPABASE_SERVICE_ROLE_KEY` goes there too when it is needed — same place,
never in the code.

## Files

- `supabase/migrations/001_init.sql` — schema + indexes + RLS policies
- `supabase/seed.sql` — 16 categories + 90 products (generated from
  `src/lib/products.ts`; re-generate with `python3 /tmp/gen_seed.py` if the
  local catalog changes)
- `src/lib/supabase.ts` — client, server admin helper, and `getProducts()`
  (Supabase first, local fallback)
- `.env.example` — the keys the store needs
