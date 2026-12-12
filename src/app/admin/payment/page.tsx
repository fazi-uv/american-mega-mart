import AdminEmptyState from "@/components/AdminEmptyState";

export default function AdminPayment() {
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Payment
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        How customers pay at checkout.
      </p>
      <div className="mt-6">
        <AdminEmptyState
          title="Checkout is paused — no payments yet"
          text="SafePay is the planned payment method for when ordering opens. The SafePay account setup is still in progress, so no payment has been taken."
        />
      </div>
    </div>
  );
}
