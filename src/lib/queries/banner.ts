// src/lib/queries/banner.ts
// Top announcement bar = WP "Simple Banner" plugin settings, via /wp-json/ark-headless/v1/banner-settings.
// Banner Visibility "Show Banner" in WP admin => shown here; "Hide Banner" (or empty text) => null.
import { cacheLife, cacheTag } from "next/cache";
import { bannerTags } from "@/lib/cacheTags";
import { getSite } from "@/lib/queries/site";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

export interface BannerData {
  visible: boolean;
  text: string;
  bg: string;
  textColor: string;
  linkColor: string;
  fontSize: string;
}

async function fetchBannerCached(): Promise<BannerData> {
  "use cache";
  cacheTag(...bannerTags());
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/banner-settings`);
  if (!res.ok) throw new Error(`Banner settings failed: ${res.status}`);
  return (await res.json()) as BannerData;
}

export async function getBanner(): Promise<BannerData | null> {
  try {
    const b = (await getSite()).globals?.banner ?? (await fetchBannerCached());
    return b.visible && b.text ? b : null;
  } catch {
    return null;
  }
}
