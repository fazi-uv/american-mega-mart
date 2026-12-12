-- American Mega Mart — orders table: add the columns the code expects
-- + let customers read their own orders.
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
--
-- Background: the live public.orders table was an older hand-made shape
-- (id, customer_id, status, subtotal_usd, total_usd, delivery_address,
-- created_at) that did NOT match the store's code, which inserts
-- order_number, customer_email, items, etc. A DROP + recreate was
-- impossible because public.order_items has a foreign key to orders, so
-- instead the missing columns are ADDED here (non-destructive) and the
-- older columns are kept — the API writes both column sets in sync.
-- The table was empty (0 orders) when this ran.
--
-- Add the missing columns (matching supabase/migrations/001_orders.sql).
alter table public.orders
  add column if not exists order_number text not null unique,
  add column if not exists customer_name text not null,
  add column if not exists customer_email text not null,
  add column if not exists customer_phone text,
  add column if not exists address text not null,
  add column if not exists city text not null,
  add column if not exists state text not null,
  add column if not exists zip text not null,
  add column if not exists items jsonb not null default '[]'::jsonb,
  add column if not exists subtotal numeric(10, 2) not null,
  add column if not exists delivery_fee numeric(10, 2),
  add column if not exists total numeric(10, 2) not null,
  add column if not exists email_sent boolean not null default false;

-- Defaults for the older columns, so any insert that omits them still works.
alter table public.orders
  alter column status set default 'placed',
  alter column subtotal_usd set default 0,
  alter column total_usd set default 0;

-- Let a signed-in customer read ONLY their own orders (for the Account
-- menu's "My Orders"). No anon SELECT exists on purpose — order rows
-- contain customer PII, so only the matching authenticated user may see
-- them (customer_email = the email on their Supabase Auth account).
drop policy if exists "orders_select_own" on public.orders;
create policy "orders_select_own" on public.orders
  for select to authenticated
  using (customer_email = (select auth.email()));
