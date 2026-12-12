/**
 * Rule-based FAQ chatbot for the American Mega Mart Help page.
 *
 * Free, no paid API, no external service — every answer comes only from
 * the store's own facts. Nothing is invented: the under-$35 delivery fee
 * is "calculated at checkout" (undecided), checkout is paused, and any
 * question outside these facts is sent to orders@americanmegamart.com.
 */

export type FaqItem = { id: string; q: string; a: string };

export const CONTACT_EMAIL = "orders@americanmegamart.com";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "delivery",
    q: "Is delivery free?",
    a: "Yes — delivery is free on orders over $35. For orders under $35, the delivery fee is calculated at checkout. Delivery takes 3 days.",
  },
  {
    id: "ebt",
    q: "Do you accept EBT?",
    a: "Yes — we have 14 EBT-eligible products. Browse them in the EBT-Eligible category on the Shop page.",
  },
  {
    id: "products",
    q: "What do you sell?",
    a: "We carry 78 products across 16 categories — Groceries, Food & Drinks, Dairy & Eggs, Beverages, Pet Food, Household, Personal Care, Baby & Kids, Electronics, Fashion, Beauty, Home & Living, Sports, Books, Perfumes, and EBT-Eligible.",
  },
  {
    id: "search",
    q: "How do I find a product?",
    a: "Use the search bar at the top of the page — type a product name or a category (for example 'coffee' or 'electronics') and pick a suggestion, or browse the Shop page by category.",
  },
  {
    id: "checkout",
    q: "Can I place an order right now?",
    a: "Not yet — orders are temporarily paused and checkout is coming soon. You can already browse the store and add products to your cart; the Add to Cart button works.",
  },
  {
    id: "deliver-to",
    q: "How do I set my delivery location?",
    a: "Click 'Deliver to' at the top of the page and enter your US ZIP code, city, or street address. Your location is saved in your browser. The default location is New York, NY 10001.",
  },
  {
    id: "returns",
    q: "What is the returns policy?",
    a: "Our returns policy is being finalised while the store gets ready to open. For any return question, email orders@americanmegamart.com and we will help.",
  },
  {
    id: "orders",
    q: "How do I track my order?",
    a: "Orders are not being placed yet — checkout is temporarily paused. Once ordering opens, every order confirmation email will include tracking details.",
  },
  {
    id: "contact",
    q: "How do I contact you?",
    a: "Email us at orders@americanmegamart.com — we reply to every message.",
  },
  {
    id: "payment",
    q: "How can I pay?",
    a: "Checkout is paused for now, so no payment is taken yet. When ordering opens, you will be able to pay securely at checkout.",
  },
];

const byId = (id: string) =>
  FAQ_ITEMS.find((f) => f.id === id)?.a ?? "";

export const GREETING_REPLY =
  "Hi! I'm the Mega Mart helper. Ask me about delivery, EBT items, products, checkout, or how to contact us — or tap a suggestion below.";

export const FALLBACK_REPLY =
  "I can help with delivery, EBT, products, searching, checkout status, delivery location, or contact details. For anything else, please email orders@americanmegamart.com and the team will help you.";

const RULES: { patterns: string[]; reply: string }[] = [
  {
    // Delivery location ("Deliver to") must beat generic "delivery".
    patterns: ["deliver to", "delivery location", "change location", "set location", "my location", "zip code", "zipcode", "postcode"],
    reply: byId("deliver-to"),
  },
  {
    patterns: ["ebt", "food stamp", "snap benefit"],
    reply: byId("ebt"),
  },
  {
    patterns: ["free deliver", "delivery free", "shipping", "delivery fee", "delivery charge", "delivery cost", "how much is deliver", "how long", "delivery time", "how fast"],
    reply: byId("delivery"),
  },
  {
    patterns: ["track", "where is my order", "order status"],
    reply: byId("orders"),
  },
  {
    patterns: ["return", "refund", "exchange"],
    reply: byId("returns"),
  },
  {
    patterns: ["pay", "payment", "credit card", "debit card"],
    reply: byId("payment"),
  },
  {
    patterns: ["checkout", "place an order", "place order", "can i order", "can i buy", "buy now", "paused", "pause", "when open", "when will you open", "opening"],
    reply: byId("checkout"),
  },
  {
    patterns: ["contact", "email", "support", "phone", "call you", "reach you"],
    reply: byId("contact"),
  },
  {
    patterns: ["search", "find a product", "find product", "looking for"],
    reply: byId("search"),
  },
  {
    patterns: ["product", "categor", "how many", "what do you sell", "what sell", "sell"],
    reply: byId("products"),
  },
  {
    patterns: ["hour", "open", "close"],
    reply:
      "The store is getting ready to open — checkout is temporarily paused and coming soon. You can browse and add products to your cart in the meantime.",
  },
];

export const QUICK_QUESTIONS = [
  "Is delivery free?",
  "Can I order now?",
  "Do you accept EBT?",
  "How do I contact you?",
];

/** Best matching rule for a free-text question; fallback when none fits. */
export function getBotReply(input: string): string {
  const q = input.toLowerCase().trim();
  if (!q) return FALLBACK_REPLY;
  if (/^(hi+|hello|hey+|aoa|salam|assalam)/.test(q)) return GREETING_REPLY;
  for (const rule of RULES) {
    if (rule.patterns.some((p) => q.includes(p))) return rule.reply;
  }
  return FALLBACK_REPLY;
}
