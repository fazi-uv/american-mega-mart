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
    a: "Orders are paused while we prepare to open. When ordering opens, delivery is planned free on orders over $35; for orders under $35 the fee will be shown at checkout before you pay.",
  },
  {
    id: "ebt",
    q: "Do you accept EBT?",
    a: "We list EBT-eligible grocery items, tagged in the EBT-Eligible category on the Shop page. Checkout is paused right now, so no payment — including EBT — is taken yet.",
  },
  {
    id: "products",
    q: "What do you sell?",
    a: "We list groceries, pet food, household and personal-care items, baby & kids, electronics, fashion, beauty, home & living (including Christmas decor and holiday tumblers), sports, books, perfumes, and EBT-eligible staples. Browse the Shop page by category.",
  },
  {
    id: "search",
    q: "How do I find a product?",
    a: "Use the search bar at the top of the page — type a product name or a category (for example 'coffee' or 'electronics') and pick a suggestion, or browse the Shop page by category.",
  },
  {
    id: "checkout",
    q: "Can I place an order right now?",
    a: "Not yet — orders are paused while we prepare to open. You can browse the store, read our guides, and add products to your cart; no payment is taken yet.",
  },
  {
    id: "deliver-to",
    q: "How do I set my delivery location?",
    a: "Click 'Deliver to' at the top of the page and enter your US ZIP code, city, or street address. Your location is saved in your browser. The default location is New York, NY 10001.",
  },
  {
    id: "returns",
    q: "What is the returns policy?",
    a: "Damaged, wrong or missing items are replaced or refunded in full. Unused items in original packaging can be returned for a change of mind, and approved refunds go back to the original payment method within one week. See our Refund & Returns page, or email orders@americanmegamart.com.",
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
      "The store is preparing to open — checkout is paused and no payment is taken yet. You can browse, read our guides, and add products to your cart in the meantime.",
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
