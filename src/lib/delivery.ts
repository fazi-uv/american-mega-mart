/** Delivery-location helpers for the "Deliver to" feature.
 *
 * ZIP -> city/state comes from a small built-in map first (instant, works
 * offline), then a free no-key lookup (zippopotam.us). If the lookup fails
 * or the ZIP is unknown, callers show just the ZIP — nothing may break.
 */

export type DeliveryLocation = {
  zip: string; // 5 digits
  city: string | null;
  state: string | null;
};

export const DEFAULT_LOCATION: DeliveryLocation = {
  zip: "10001",
  city: "New York",
  state: "NY",
};

export const STORAGE_KEY = "amm-deliver-zip-v1";

/** Small built-in map of common US ZIPs (major metros + NYC area). */
const ZIP_MAP: Record<string, { city: string; state: string }> = {
  "10001": { city: "New York", state: "NY" },
  "10002": { city: "New York", state: "NY" },
  "10012": { city: "New York", state: "NY" },
  "10014": { city: "New York", state: "NY" },
  "10016": { city: "New York", state: "NY" },
  "10017": { city: "New York", state: "NY" },
  "10019": { city: "New York", state: "NY" },
  "10022": { city: "New York", state: "NY" },
  "10023": { city: "New York", state: "NY" },
  "10025": { city: "New York", state: "NY" },
  "10027": { city: "New York", state: "NY" },
  "10028": { city: "New York", state: "NY" },
  "10036": { city: "New York", state: "NY" },
  "10451": { city: "Bronx", state: "NY" },
  "11201": { city: "Brooklyn", state: "NY" },
  "07030": { city: "Hoboken", state: "NJ" },
  "07302": { city: "Jersey City", state: "NJ" },
  "02108": { city: "Boston", state: "MA" },
  "02110": { city: "Boston", state: "MA" },
  "02115": { city: "Boston", state: "MA" },
  "19103": { city: "Philadelphia", state: "PA" },
  "20001": { city: "Washington", state: "DC" },
  "20004": { city: "Washington", state: "DC" },
  "30301": { city: "Atlanta", state: "GA" },
  "30303": { city: "Atlanta", state: "GA" },
  "33101": { city: "Miami", state: "FL" },
  "33139": { city: "Miami Beach", state: "FL" },
  "60601": { city: "Chicago", state: "IL" },
  "60607": { city: "Chicago", state: "IL" },
  "60614": { city: "Chicago", state: "IL" },
  "75201": { city: "Dallas", state: "TX" },
  "77001": { city: "Houston", state: "TX" },
  "77002": { city: "Houston", state: "TX" },
  "85001": { city: "Phoenix", state: "AZ" },
  "90001": { city: "Los Angeles", state: "CA" },
  "90012": { city: "Los Angeles", state: "CA" },
  "90015": { city: "Los Angeles", state: "CA" },
  "90210": { city: "Beverly Hills", state: "CA" },
  "90291": { city: "Venice", state: "CA" },
  "94102": { city: "San Francisco", state: "CA" },
  "94110": { city: "San Francisco", state: "CA" },
  "98101": { city: "Seattle", state: "WA" },
};

/** Accepts 5 digits or ZIP+4 (12345-6789). Returns the 5-digit part or null. */
export function parseZip(input: string): string | null {
  const v = input.trim();
  if (!/^\d{5}(-\d{4})?$/.test(v)) return null;
  return v.slice(0, 5);
}

export function lookupZipLocal(zip5: string): {
  city: string;
  state: string;
} | null {
  return ZIP_MAP[zip5] ?? null;
}

/** Free no-key lookup (zippopotam.us). Returns null on any failure. */
export async function lookupZipRemote(zip5: string): Promise<{
  city: string;
  state: string;
} | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    const res = await fetch(`https://api.zippopotam.us/us/${zip5}`, {
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const place = data?.places?.[0];
    if (!place?.["place name"] || !place?.["state abbreviation"]) return null;
    return {
      city: place["place name"],
      state: place["state abbreviation"],
    };
  } catch {
    return null;
  }
}

/**
 * Free no-key lookup of a city's ZIP codes (zippopotam.us).
 * Needs the state ("Austin, TX" -> state TX, city Austin). Returns up to
 * `limit` places with their ZIPs, or [] on any failure.
 */
export async function lookupCityState(
  city: string,
  state: string,
  limit = 6,
): Promise<DeliveryLocation[]> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    const res = await fetch(
      `https://api.zippopotam.us/us/${encodeURIComponent(state)}/${encodeURIComponent(city)}`,
      { signal: ctrl.signal },
    );
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    const places: any[] = Array.isArray(data?.places) ? data.places : [];
    return places
      .filter((p: any) => p?.["post code"])
      .slice(0, limit)
      .map((p: any) => ({
        zip: p["post code"],
        city: p["place name"] ?? city,
        state: data["state abbreviation"] ?? state,
      }));
  } catch {
    return [];
  }
}

/** Curated major ZIPs, keyed "City|ST" -> best-known ZIP (smallest in the map). */
const CITY_ZIP: Record<string, string> = {};
for (const [zip, { city, state }] of Object.entries(ZIP_MAP)) {
  const key = `${city}|${state}`;
  if (!CITY_ZIP[key] || zip < CITY_ZIP[key]) CITY_ZIP[key] = zip;
}

/** Prefer the curated well-known ZIP for a city (e.g. New York -> 10001). */
function preferKnownZip(p: { zip: string; city: string; state: string }) {
  const known = CITY_ZIP[`${p.city}|${p.state}`];
  return known ? { ...p, zip: known } : p;
}
/**
 * Street-address suggestions for the whole USA, via the free
 * OpenStreetMap Nominatim service (same-origin /api/address-suggest
 * route — no key, no paid API). Returns [] on any failure.
 */
export type AddressSuggestion = {
  street: string;
  city: string | null;
  state: string | null;
  zip: string | null;
  label: string;
};

export async function searchAddresses(
  query: string,
): Promise<AddressSuggestion[]> {
  const q = query.trim();
  if (q.length < 4) return [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(
      `/api/address-suggest?q=${encodeURIComponent(q)}`,
      { signal: ctrl.signal },
    );
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.items) ? data.items : [];
  } catch {
    return [];
  }
}

let placesCache: Promise<
  { zip: string; city: string; state: string }[]
> | null = null;

function loadPlaces() {
  if (!placesCache) {
    placesCache = import("./us-places").then((m) =>
      m.US_PLACES.map(([zip, city, state]) => ({ zip, city, state })),
    );
  }
  return placesCache;
}

/**
 * Suggestions for the Deliver-to field, for the whole USA:
 * - digits (ZIP prefix) -> bundled cities whose ZIP starts with it
 * - letters (city) -> bundled cities whose name starts with / contains it
 * - "City, ST" -> live zippopotam lookup for that city's ZIPs
 * - full 5-digit ZIP -> the live lookup result for that ZIP
 * Always returns [] on failure — the plain ZIP save flow still works.
 */
export async function searchPlaces(
  raw: string,
  limit = 6,
): Promise<DeliveryLocation[]> {
  const q = raw.trim();
  if (q.length < 2) return [];

  // "City, ST" (or "City ST") -> live lookup for that city's ZIPs.
  const cityState = q.match(/^(.+?)[,\s]+([A-Za-z]{2})$/);
  if (cityState && !/^\d+$/.test(q)) {
    const live = await lookupCityState(
      cityState[1].trim(),
      cityState[2].toUpperCase(),
      limit,
    );
    if (live.length > 0) return live;
  }

  const places = await loadPlaces().catch(() => []);
  const lower = q.toLowerCase();

  // Digits -> ZIP prefix match: curated major ZIPs first, then the
  // bundled 1,500-city list (deduped by ZIP).
  if (/^\d+$/.test(q)) {
    const mapHits = Object.entries(ZIP_MAP)
      .filter(([zip]) => zip.startsWith(q))
      .map(([zip, { city, state }]) => ({ zip, city, state }));
    const byZip = places.filter((p) => p.zip.startsWith(q));
    const out = [
      ...mapHits,
      ...byZip.filter((p) => !mapHits.some((m) => m.zip === p.zip)),
    ].slice(0, limit);
    // A full 5-digit ZIP also gets its live-resolved place first.
    if (q.length === 5) {
      const live = await lookupZipRemote(q);
      if (live) {
        const found = { zip: q, ...live };
        return [
          found,
          ...out.filter((p) => p.zip !== q),
        ].slice(0, limit);
      }
    }
    return out;
  }

  // Letters -> city name match (starts-with first, then contains).
  // Curated well-known ZIPs win for cities that have one (New York 10001).
  const starts = places.filter((p) => p.city.toLowerCase().startsWith(lower));
  const contains = places.filter(
    (p) =>
      !p.city.toLowerCase().startsWith(lower) &&
      p.city.toLowerCase().includes(lower),
  );
  return [...starts, ...contains].slice(0, limit).map(preferKnownZip);
}

/**
 * Resolve free-form Deliver-to input to a location:
 * a 5-digit ZIP (or ZIP+4), a "City, ST" pair, or a plain city name from
 * the bundled list. Returns null when nothing matches.
 */
export async function resolvePlace(input: string): Promise<DeliveryLocation | null> {
  const zip5 = parseZip(input);
  if (zip5) return resolveLocation(zip5);
  const q = input.trim();
  const cityState = q.match(/^(.+?)[,\s]+([A-Za-z]{2})$/);
  if (cityState) {
    const live = await lookupCityState(
      cityState[1].trim(),
      cityState[2].toUpperCase(),
      1,
    );
    if (live.length > 0) return live[0];
  }
  if (q.length >= 2) {
    const matches = await searchPlaces(q, 1);
    if (matches.length > 0) return matches[0];
  }
  return null;
}

/** Resolve a ZIP to a full location: built-in map first, then free lookup. */
export async function resolveLocation(zip5: string): Promise<DeliveryLocation> {
  const local = lookupZipLocal(zip5);
  if (local) return { zip: zip5, ...local };
  const remote = await lookupZipRemote(zip5);
  if (remote) return { zip: zip5, ...remote };
  return { zip: zip5, city: null, state: null };
}

/** "Deliver to New York, NY 10001" — city + state when known, else just the ZIP. */
export function formatLocation(loc: DeliveryLocation): string {
  if (loc.city && loc.state) return `${loc.city}, ${loc.state} ${loc.zip}`;
  if (loc.city) return `${loc.city} ${loc.zip}`;
  return loc.zip;
}

export function loadSavedLocation(): DeliveryLocation | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DeliveryLocation>;
    if (typeof parsed.zip !== "string" || !/^\d{5}$/.test(parsed.zip)) {
      return null;
    }
    return {
      zip: parsed.zip,
      city: typeof parsed.city === "string" ? parsed.city : null,
      state: typeof parsed.state === "string" ? parsed.state : null,
    };
  } catch {
    return null;
  }
}

export function saveLocation(loc: DeliveryLocation): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
  } catch {
    // Storage unavailable (private mode, etc.) — location still works in-memory.
  }
}
