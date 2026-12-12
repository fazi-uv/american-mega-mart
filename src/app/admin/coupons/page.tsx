import AdminEmptyState from "@/components/AdminEmptyState";

export default function AdminCoupons() {
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Coupons &amp; Offers
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Discount codes and promotions for customers.
      </p>
      <div className="mt-6">
        <AdminEmptyState
          title="No coupons yet"
          text="Coupons and offers are not set up. When a promotion is created, it will list here with its code, discount, and status."
        />
      </div>
    </div>
  );
}
