-- American Mega Mart — let customers read their own orders
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
--
-- The Account menu's "My Orders" reads the signed-in customer's own rows
-- through /api/my-orders. No anon SELECT exists on purpose — order rows
-- contain customer PII, so only the matching authenticated user may see
-- them (customer_email = the email on their Supabase Auth account).

drop policy if exists "orders_select_own" on public.orders;
create policy "orders_select_own" on public.orders
  for select to authenticated
  using (customer_email = (select auth.email()));
