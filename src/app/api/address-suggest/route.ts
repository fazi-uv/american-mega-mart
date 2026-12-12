import { NextResponse } from "next/server";

/**
 * Street-address suggestions for the whole USA, via the free
 * OpenStreetMap Nominatim service (no key, no paid API).
 *
 * GET /api/address-suggest?q=1600%20Amphitheatre%20Pkwy
 *   -> { items: [{ street, city, state, zip, label }, ...] }
 *
 * The browser calls this same-origin route (not Nominatim directly) so
 * the request carries a proper identifying User-Agent (Nominatim's
 * usage policy) and results are cached server-side. The client debounces
 * its calls; this route never throws — on any failure it returns [].
 */

export type AddressSuggestion = {
  street: string; // "1600 Amphitheatre Parkway"
  city: string | null;
  state: string | null; // 2-letter code, e.g. "CA"
  zip: string | null; // 5 digits
  label: string; // "1600 Amphitheatre Parkway, Mountain View, CA 94043"
};

const cache = new Map<string, { at: number; items: AddressSuggestion[] }>();
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;

function cleanCity(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw
    .replace(/^(Village of |City of |Town of )/i, "")
    .trim();
  return cleaned || null;
}

function parseItem(item: unknown): AddressSuggestion | null {
  const addr = (item as { address?: Record<string, unknown> })?.address ?? {};
  const road =
    typeof addr.road === "string"
      ? addr.road
      : typeof addr.pedestrian === "string"
        ? addr.pedestrian
        : null;
  const house =
    typeof addr.house_number === "string" ? addr.house_number : null;
  const street = [house, road].filter(Boolean).join(" ");
  const city = cleanCity(
    addr.city ?? addr.town ?? addr.village ?? addr.hamlet ?? null,
  );
  const iso =
    typeof addr["ISO3166-2-lvl4"] === "string"
      ? addr["ISO3166-2-lvl4"]
      : null;
  const state = iso?.includes("-") ? iso.split("-")[1] : null;
  const postcode = typeof addr.postcode === "string" ? addr.postcode : null;
  const zip =
    postcode && /^\d{5}/.test(postcode) ? postcode.slice(0, 5) : null;
  if (!street && !city) return null;
  const label = [street, city, state, zip].filter(Boolean).join(", ");
  return { street, city, state, zip, label };
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 4 || q.length > 100) {
    return NextResponse.json({ items: [] });
  }

  const key = q.toLowerCase();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) {
    return NextResponse.json({ items: hit.items });
  }

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    const url =
      `https://nominatim.openstreetmap.org/search` +
      `?format=jsonv2&countrycodes=us&addressdetails=1&limit=5&layer=address` +
      `&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent":
          "AmericanMegaMart/1.0 (contact@americanmegamart.com)",
        Accept: "application/json",
      },
    });
    clearTimeout(timer);
    if (!res.ok) return NextResponse.json({ items: [] });

    const data: unknown = await res.json();
    const seen = new Set<string>();
    const items: AddressSuggestion[] = [];
    for (const raw of Array.isArray(data) ? data : []) {
      const parsed = parseItem(raw);
      if (!parsed) continue;
      const dedupe = `${parsed.street}|${parsed.zip}`;
      if (seen.has(dedupe)) continue;
      seen.add(dedupe);
      items.push(parsed);
      if (items.length >= 5) break;
    }
    if (cache.size >= MAX_CACHE_ENTRIES) cache.clear();
    cache.set(key, { at: Date.now(), items });
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
