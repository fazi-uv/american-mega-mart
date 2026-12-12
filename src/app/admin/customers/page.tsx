import AdminEmptyState from "@/components/AdminEmptyState";

export default function AdminCustomers() {
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Customers
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        People who shop at the store will show up here.
      </p>
      <div className="mt-6">
        <AdminEmptyState
          title="No customers with orders yet"
          text="No order has been placed — checkout is paused. Customer accounts that sign up live in Supabase Auth; customers will appear here once they order."
        />
      </div>
    </div>
  );
}
