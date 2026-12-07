// src/lib/stockists.ts
import { cacheLife, cacheTag } from "next/cache";
import { stockistTags } from "@/lib/cacheTags";
import { getSite } from "@/lib/queries/site";
import type { StockistSettings } from "@/types/stockist";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

export const STOCKIST_CACHE_TAG = "stockists";

// Cached for a week; clear sooner via /api/revalidate?secret=...&tag=stockists
async function fetchSettingsCached(): Promise<StockistSettings> {
  "use cache";
  cacheTag(...stockistTags());
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/stockist-settings`);
  // Throwing keeps a failed fetch out of the cache, so the next request retries
  if (!res.ok) throw new Error(`Stockist settings failed: ${res.status}`);
  return (await res.json()) as StockistSettings;
}

export async function getStockistSettings(): Promise<StockistSettings | null> {
  // normally bundled in the single site query; own REST fetch only until the plugin field is live
  const bundled = (await getSite()).globals?.stockist;
  if (bundled) return bundled;
  try {
    return await fetchSettingsCached();
  } catch {
    return null;
  }
}

interface NearestResult {
  status: number;
  body: unknown;
}

// Search results and the pre-search list are cached per query too, so stockist edits show after the weekly refresh or a manual clear
export async function getStockistApiCached(path: string, queryString: string): Promise<NearestResult> {
  "use cache";
  cacheTag(...stockistTags());
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}/wp-json/${path}?${queryString}`);
  // 4xx (no match, bad input) is a real answer worth caching; 5xx is a fault and must not be
  if (res.status >= 500) throw new Error(`Stockist search failed: ${res.status}`);
  return { status: res.status, body: await res.json() };
}
