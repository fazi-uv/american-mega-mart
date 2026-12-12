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
