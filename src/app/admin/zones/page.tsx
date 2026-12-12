import AdminEmptyState from "@/components/AdminEmptyState";

export default function AdminZones() {
  return (
    <div>
      <h1 className="font-display text-[28px] font-bold uppercase leading-tight">
        Zones
      </h1>
      <p className="mt-1 text-[14.5px] text-muted">
        Delivery zones for the store.
      </p>
      <div className="mt-6">
        <AdminEmptyState
          title="No delivery zones set up yet"
          text="The store delivers across the USA — customers set their location with a ZIP code, city, or street address (default New York, NY 10001). Separate delivery zones have not been configured."
        />
      </div>
    </div>
  );
}
