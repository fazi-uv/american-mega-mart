import AdminEmptyState from "@/components/AdminEmptyState";

export default function AdminRefunds() {
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Refunds
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Refunds issued to customers.
      </p>
      <div className="mt-6">
        <AdminEmptyState
          title="No refunds"
          text="No order has been placed, so no refund has been issued. Refund requests will list here once the store starts selling."
        />
      </div>
    </div>
  );
}
