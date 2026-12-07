// src/lib/seoSchema.ts
import type { WPSeo } from "@/types/seo";

const WP_URL = (process.env.NEXT_PUBLIC_WP_URL ?? "").replace(/\/+$/, "");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// Yoast schema holds WP-domain URLs; swap the origin so search engines see the Next domain
export function schemaJson(seo: WPSeo | null): string | null {
  const raw = seo?.schema?.raw;
  if (!raw) return null;
  const swapped = WP_URL ? raw.split(WP_URL).join(SITE_URL) : raw;
  try {
    JSON.parse(swapped);
  } catch {
    return null;
  }
  // "<" is escaped so the JSON can never close the script tag early
  return swapped.replace(/</g, "\\u003c");
}
