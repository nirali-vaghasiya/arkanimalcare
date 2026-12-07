// src/lib/wpSitemap.ts
import { cacheLife, cacheTag } from "next/cache";
import { TAG_ALL } from "@/lib/cacheTags";

const WP_URL = (process.env.NEXT_PUBLIC_WP_URL ?? "").replace(/\/+$/, "");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// Only Yoast sitemap file names and robots.txt are ever fetched, never a free-form path
export const SITEMAP_NAME = /^(sitemap_index|[a-z0-9_]+-sitemap\d*)$/;

// Plain text/XML from WP, cached; a failed fetch throws so it is never cached
export async function getWpFile(path: string): Promise<string> {
  "use cache";
  cacheTag(TAG_ALL, "seo");
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}${path}`);
  if (!res.ok) throw new Error(`WP file fetch failed: ${res.status} ${path}`);
  return res.text();
}

// Same sitemap as WP, but every URL points to the Next domain
export function rewriteSitemap(xml: string): string {
  return xml
    // the Next site is English only, so Polylang's /fr/ pages are left out
    .replace(/<url>\s*<loc>https?:\/\/[^/<]+\/fr\/[^<]*<\/loc>[\s\S]*?<\/url>\s*/g, "")
    .replace(/<\?xml-stylesheet[^>]*\?>\s*/g, "") // the XSL lives on the WP domain
    .split(WP_URL)
    .join(SITE_URL)
    .replace(/<loc>([^<]*)<\/loc>/g, (_, url: string) => {
      // Next redirects /x/ to /x, so page URLs must not keep WP's trailing slash (sitemap files and the home URL are left as is)
      const isFile = /\.(xml|xsl)$/.test(url);
      const isHome = url === `${SITE_URL}/`;
      return `<loc>${isFile || isHome ? url : url.replace(/\/+$/, "")}</loc>`;
    });
}

// WP robots.txt with the domain swapped, so rules and the Sitemap line stay in sync with Yoast
export function rewriteRobots(txt: string): string {
  return txt.split(WP_URL).join(SITE_URL);
}
