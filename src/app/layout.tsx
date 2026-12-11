import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://americanmegamart.com"),
  title: {
    default: "American Mega Mart — Groceries, Electronics, Fashion & More",
    template: "%s | American Mega Mart",
  },
  description:
    "American Mega Mart is your neighborhood general store online — groceries, electronics, fashion, beauty, pet food, baby & kids, books, perfumes and more, delivered across the USA. Free delivery on orders over $35.",
  keywords: [
    "American Mega Mart",
    "grocery store USA",
    "online mart",
    "groceries delivery",
    "daily essentials",
    "electronics",
    "pet food",
    "fashion",
    "beauty",
    "books",
  ],
  openGraph: {
    title: "American Mega Mart — Groceries, Electronics, Fashion & More",
    description:
      "Groceries, electronics, fashion, beauty, pet food, baby & kids, books, perfumes and more — delivered across the USA.",
    url: "https://americanmegamart.com",
    siteName: "American Mega Mart",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
