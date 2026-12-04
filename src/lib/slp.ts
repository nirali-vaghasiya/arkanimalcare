// src/lib/slp.ts
import { cacheLife, cacheTag } from "next/cache";
import { stockistTags } from "@/lib/cacheTags";
import { decodeWPEntities } from "@/lib/postHelpers";
import type { SlpLocation, SlpSettings, WpPageContent } from "@/types/slp";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

async function fetchSettingsCached(): Promise<SlpSettings> {
  "use cache";
  cacheTag(...stockistTags());
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/slp-settings`);
  // Throwing keeps a failed fetch out of the cache so the next request retries
  if (!res.ok) throw new Error(`SLP settings failed: ${res.status}`);
  return (await res.json()) as SlpSettings;
}

export async function getSlpSettings(): Promise<SlpSettings | null> {
  try {
    return await fetchSettingsCached();
  } catch {
    return null;
  }
}

async function fetchPageCached(slug: string): Promise<WpPageContent> {
  "use cache";
  cacheTag(...stockistTags());
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/page?slug=${encodeURIComponent(slug)}`);
  if (!res.ok) throw new Error(`Page ${slug} failed: ${res.status}`);
  return (await res.json()) as WpPageContent;
}

export async function getWpPage(slug: string): Promise<WpPageContent | null> {
  try {
    return await fetchPageCached(slug);
  } catch {
    return null;
  }
}

// Same Google geocoder the WP page uses (via the plugin endpoint), so both sites search from the same point
async function geocodeViaWp(query: string, country: string) {
  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/slp-geocode?q=${encodeURIComponent(query)}&region=${country.toLowerCase()}`);
  if (!res.ok) return null;
  const hit = (await res.json()) as { lat: number; lng: number; label: string };
  return typeof hit.lat === "number" ? hit : null;
}

export async function geocodeCached(query: string, country: string) {
  "use cache";
  cacheTag(...stockistTags());
  cacheLife("weeks");

  // Falls back to free OSM until the plugin endpoint is live on WP
  const fromWp = await geocodeViaWp(query, country).catch(() => null);
  if (fromWp) return fromWp;

  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=${country.toLowerCase()}&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { "User-Agent": "ark-animal-care-site" } });
  if (!res.ok) throw new Error(`Geocode failed: ${res.status}`);
  const rows = (await res.json()) as { lat: string; lon: string; display_name: string }[];
  const hit = rows[0];
  return hit ? { lat: parseFloat(hit.lat), lng: parseFloat(hit.lon), label: hit.display_name } : null;
}

interface RawSlp {
  id: string; name: string; address: string; address2: string; city: string; state: string; zip: string;
  country: string; lat: string; lng: string; phone: string; email: string; url: string; hours: string; distance: string;
}

// The plugin's own public AJAX search — same call its [SLPLUS] page makes
export async function slpSearchCached(lat: number, lng: number, radius: number): Promise<SlpLocation[]> {
  "use cache";
  cacheTag(...stockistTags());
  cacheLife("weeks");

  const body = new URLSearchParams({ action: "csl_ajax_search", lat: String(lat), lng: String(lng), radius: String(radius) });
  const res = await fetch(`${WP_URL}/wp-admin/admin-ajax.php`, { method: "POST", body });
  if (!res.ok) throw new Error(`SLP search failed: ${res.status}`);
  const json = (await res.json()) as { success: boolean; response?: RawSlp[] };
  if (!json.success) throw new Error("SLP search unsuccessful");

  return (json.response ?? []).map((r) => ({
    id: r.id,
    // SLP stores names HTML-escaped ("Mullaly &amp; O'Dwyer")
    name: decodeWPEntities(r.name.trim()),
    address: decodeWPEntities(r.address),
    address2: decodeWPEntities(r.address2),
    city: decodeWPEntities(r.city),
    state: r.state,
    zip: r.zip,
    country: r.country,
    lat: r.lat,
    lng: r.lng,
    phone: r.phone.trim(),
    email: r.email,
    url: r.url && !/^https?:\/\//.test(r.url) ? `https://${r.url}` : r.url,
    hours: r.hours,
    distance: Math.round(parseFloat(r.distance) * 10) / 10,
  }));
}
