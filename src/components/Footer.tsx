import Link from "next/link";

/** Static year — new Date() is not allowed during prerendering (Next 16 cacheComponents). */
const COPYRIGHT_YEAR = 2026;

const SHOP_LINKS = [
  "Groceries",
  "Pet Food",
  "Beauty",
  "Perfumes",
  "Electronics",
  "Fashion",
  "Weekly Deals",
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy-2 text-[#c9dcee]">
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="grid gap-[22px] py-[34px] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <h4 className="font-display text-[19px] font-bold uppercase text-white">
              American Mega Mart
            </h4>
            <p className="mt-2 text-[14.5px] leading-[1.55]">
              Your online mega mart for the USA — groceries, fashion, beauty,
              electronics and everyday essentials for your home. Honest
              prices and fast delivery across America.
            </p>
            <p className="mt-3 text-[14.5px] font-bold text-white">
              americanmegamart.com
            </p>
          </div>
          <div>
            <h4 className="font-display text-[19px] font-bold uppercase text-white">
              Shop
            </h4>
            <nav aria-label="Shop links" className="mt-2">
              {SHOP_LINKS.map((label) =>
                label === "Weekly Deals" ? (
                  <Link
                    key={label}
                    href="/#deals"
                    className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
                  >
                    {label}
                  </Link>
                ) : (
                  <Link
                    key={label}
                    href={`/shop?category=${encodeURIComponent(label)}`}
                    className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
                  >
                    {label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <div>
            <h4 className="font-display text-[19px] font-bold uppercase text-white">
              Help
            </h4>
            <nav aria-label="Help links" className="mt-2">
              {[
                { label: "Delivery Info", href: "/help#delivery" },
                { label: "Returns", href: "/help#returns" },
                { label: "Track Order", href: "/help#orders" },
                { label: "Contact Us", href: "/contact" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h4 className="font-display text-[19px] font-bold uppercase text-white">
              Company
            </h4>
            <nav aria-label="Company links" className="mt-2">
              {[
                { label: "About Us", href: "/about" },
                { label: "Terms & Conditions", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Refund & Returns", href: "/refund-policy" },
                { label: "Shipping & Cancellation", href: "/shipping-policy" },
                { label: "Contact Us", href: "/contact" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2.5 border-t border-white/15 py-[14px] text-[13.5px]">
          <span>© {COPYRIGHT_YEAR} American Mega Mart</span>
          <span>Next.js Store · Payment: SafePay · Hosting: Vercel</span>
        </div>
      </div>
    </footer>
  );
}
