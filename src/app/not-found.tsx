import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for does not exist at American Mega Mart. Search the store or browse groceries, electronics, fashion and more.",
  robots: { index: false, follow: true },
};

/** Custom 404 page — renders with a real 404 status. */
export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-10">
      <div className="mx-auto max-w-xl rounded-[20px] bg-navy px-6 py-10 text-center text-white shadow-[0_10px_30px_rgba(14,42,71,0.12)] sm:px-10">
        <p className="font-display text-[64px] font-bold leading-none text-amber">
          404
        </p>
        <h1 className="mt-3 font-display text-[28px] font-bold uppercase leading-tight">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-[#c9dcee]">
          The page you are looking for does not exist, or it may have
          moved. Try searching for what you need, or start from one of the
          links below.
        </p>
        <form
          action="/shop"
          method="get"
          role="search"
          className="mx-auto mt-6 flex min-h-[46px] max-w-md overflow-hidden rounded-full bg-white"
        >
          <label className="sr-only" htmlFor="notfound-search">
            Search products
          </label>
          <input
            id="notfound-search"
            name="q"
            type="search"
            placeholder="Search milk, perfumes, pet food…"
            autoComplete="off"
            className="min-w-0 flex-1 border-0 px-[18px] text-[15px] text-ink outline-none"
          />
          <button
            type="submit"
            className="bg-amber px-[18px] text-[15px] font-bold text-[#231a00]"
          >
            Search
          </button>
        </form>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="rounded-full bg-brand px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:brightness-110"
          >
            Home
          </Link>
          <Link
            href="/shop"
            className="rounded-full bg-white px-5 py-2.5 text-[14.5px] font-bold text-navy transition hover:brightness-95"
          >
            Shop
          </Link>
          <Link
            href="/help"
            className="rounded-full border border-white/40 px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:bg-white/10"
          >
            Help
          </Link>
        </div>
      </div>
    </div>
  );
}
