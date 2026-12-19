import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import StoreChrome from "@/components/StoreChrome";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.americanmegamart.com"),
  title: {
    default: "American Mega Mart — Groceries, Electronics, Fashion & More",
    template: "%s | American Mega Mart",
  },
  description:
    "American Mega Mart is your online general store in the USA — groceries, electronics, fashion, beauty, pet food and everyday essentials, with clear USD prices. Orders are paused while we prepare to open.",
  keywords: [
    "American Mega Mart",
    "online grocery store USA",
    "buy groceries online",
    "grocery delivery USA",
    "general store online USA",
    "daily essentials delivered",
    "electronics online store",
    "pet food delivery",
    "fashion online USA",
    "beauty products online",
    "household essentials",
  ],
  // No canonical here: each page sets its own, so pages without
  // metadata never claim the homepage as their canonical URL.
  twitter: {
    card: "summary_large_image",
    title: "American Mega Mart — Groceries, Electronics, Fashion & More",
    description:
      "Browse groceries and everyday essentials online in the USA. Orders are paused while we prepare to open.",
    images: ["https://www.americanmegamart.com/assets/hero.jpg"],
  },
  openGraph: {
    title: "American Mega Mart — Groceries, Electronics, Fashion & More",
    description:
      "Groceries, electronics, fashion, beauty, pet food, baby & kids, books, perfumes and more — delivered across the USA.",
    url: "https://www.americanmegamart.com",
    siteName: "American Mega Mart",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.americanmegamart.com/assets/hero.jpg",
        alt: "American Mega Mart",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3347166811905520" crossOrigin="anonymous"></script>
      </head>
      <body className="h-full bg-page text-ink antialiased">
        <CartProvider>
          <StoreChrome>{children}</StoreChrome>
        </CartProvider>
      </body>
    </html>
  );
}
