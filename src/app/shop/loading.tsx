/** Instant loading shell for /shop so category clicks feel immediate. */
export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10" aria-busy="true">
      <h1 className="font-display text-[32px] uppercase leading-none text-ink">
        Shop All Products
      </h1>
      <p className="mt-2 text-muted">
        Groceries, electronics, fashion, beauty, pet food and more — free
        delivery on orders over $35.
      </p>
      <div aria-hidden="true" className="mt-8">
        <div className="h-11 w-full max-w-sm animate-pulse rounded-full bg-[#eef1f4]" />
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-[14px] border border-line bg-white"
            >
              <div className="aspect-[4/3] animate-pulse bg-[#eef1f4]" />
              <div className="space-y-2 p-4">
                <div className="h-3 w-1/3 animate-pulse rounded bg-[#eef1f4]" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-[#eef1f4]" />
                <div className="h-6 w-1/2 animate-pulse rounded bg-[#eef1f4]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
