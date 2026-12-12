-- American Mega Mart — saved payment methods
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
--
-- No payment method is wired yet (SafePay is not connected, checkout is
-- paused), so this table starts EMPTY and the Payment Methods page shows
-- "No payment methods saved yet". When a payment provider is wired, saved
-- cards are stored here (brand + last 4 digits only — never full card
-- numbers) and appear on the page. A customer can only read/delete their
-- own rows (customer_email = their Auth email).

create table if not exists public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  customer_email text not null,
  brand text not null,
  last4 text not null check (char_length(last4) = 4),
  exp_month smallint,
  exp_year smallint,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.payment_methods enable row level security;

drop policy if exists "payment_methods_select_own" on public.payment_methods;
create policy "payment_methods_select_own" on public.payment_methods
  for select to authenticated
  using (customer_email = (select auth.email()));

drop policy if exists "payment_methods_delete_own" on public.payment_methods;
create policy "payment_methods_delete_own" on public.payment_methods
  for delete to authenticated
  using (customer_email = (select auth.email()));
