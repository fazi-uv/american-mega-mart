import AdminEmptyState from "@/components/AdminEmptyState";

export default function AdminOrders() {
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Orders
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Every order placed on the store will show up here.
      </p>
      <div className="mt-6">
        <AdminEmptyState
          title="No orders yet"
          text="Checkout is temporarily paused, so no order has been placed. Orders will list here — with customer, items, and total — as soon as the store opens."
          actionLabel="View the storefront"
          actionHref="/"
        />
      </div>
    </div>
  );
}
