import Link from "next/link";
import { VISIBLE_CATEGORIES } from "@/lib/products";

/** Static year — new Date() is not allowed during prerendering (Next 16 cacheComponents). */
const COPYRIGHT_YEAR = 2026;

// Every category is linked from the footer (split over two columns),
// so no category page depends only on the header nav for internal links.
const SHOP_LINKS = VISIBLE_CATEGORIES.slice(0, 6);
const MORE_LINKS = VISIBLE_CATEGORIES.slice(6);

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy-2 text-[#c9dcee]">
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="grid gap-[22px] py-[34px] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <h2 className="font-display text-[19px] font-bold uppercase text-white">
              American Mega Mart
            </h2>
            <p className="mt-2 text-[14.5px] leading-[1.55]">
              Your online mega mart for the USA — groceries, fashion, beauty,
              electronics and everyday essentials for your home. Honest
              clear prices, with delivery across America when ordering opens.
            </p>
            <p className="mt-3 text-[14.5px] font-bold text-white">
              <Link href="/" className="hover:underline">
                americanmegamart.com
              </Link>
            </p>
            <p className="mt-1 text-[14.5px]">
              <a
                href="mailto:orders@americanmegamart.com"
                className="hover:text-white hover:underline"
              >
                orders@americanmegamart.com
              </a>
            </p>
          </div>
          <div>
            <h2 className="font-display text-[19px] font-bold uppercase text-white">
              Shop
            </h2>
            <nav aria-label="Shop by category" className="mt-2">
              <Link
                href="/shop"
                className="block min-h-[28px] py-1 text-[14.5px] font-semibold hover:text-white"
              >
                Shop All Products
              </Link>
              {SHOP_LINKS.map((label) => (
                <Link
                  key={label}
                  href={`/shop?category=${encodeURIComponent(label)}`}
                  className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="font-display text-[19px] font-bold uppercase text-white">
              More Categories
            </h2>
            <nav aria-label="More categories" className="mt-2">
              {MORE_LINKS.map((label) => (
                <Link
                  key={label}
                  href={`/shop?category=${encodeURIComponent(label)}`}
                  className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/#deals"
                className="block min-h-[28px] py-1 text-[14.5px] hover:text-white"
              >
                Holiday Picks
              </Link>
            </nav>
          </div>
          <div>
            <h2 className="font-display text-[19px] font-bold uppercase text-white">
              Help
            </h2>
            <nav aria-label="Help links" className="mt-2">
              {[
                { label: "Help Centre", href: "/help" },
                { label: "Delivery Info", href: "/help#delivery" },
                { label: "Shipping & Cancellation", href: "/shipping-policy" },
                { label: "Refund & Returns", href: "/refund-policy" },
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
            <h2 className="font-display text-[19px] font-bold uppercase text-white">
              Company
            </h2>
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
          <span><a href="/guides" className="hover:text-white hover:underline">Guides</a> · Orders paused while we prepare to open</span>
        </div>
      </div>
    </footer>
  );
}
