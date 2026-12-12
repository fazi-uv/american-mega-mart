-- American Mega Mart — orders table
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- The /api/orders route inserts here when the table exists. Until then,
-- orders still go through: the confirmation emails carry the full details.
--
-- Row Level Security is ON. The anon INSERT policy below lets the API route
-- (which uses the anon key when no service_role key is set) store orders.
-- There is NO anon SELECT policy on purpose — order data is PII, read it
-- only from the Supabase dashboard or with the service_role key.
-- If you later set SUPABASE_SERVICE_ROLE_KEY in Vercel, the API route uses
-- it instead and you can drop the anon INSERT policy.

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  address text not null,
  city text not null,
  state text not null,
  zip text not null,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(10, 2) not null,
  delivery_fee numeric(10, 2),
  total numeric(10, 2) not null,
  email_sent boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

drop policy if exists "orders_anon_insert" on public.orders;
create policy "orders_anon_insert" on public.orders
  for insert to anon
  with check (true);

drop policy if exists "orders_anon_update_email_sent" on public.orders;
create policy "orders_anon_update_email_sent" on public.orders
  for update to anon
  using (true)
  with check (true);
