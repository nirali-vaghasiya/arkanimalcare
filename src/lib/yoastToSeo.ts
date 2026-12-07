// src/lib/yoastToSeo.ts
import type { WPSeo } from "@/types/seo";
import type { YoastHead } from "@/types/post";

const NAMED: Record<string, string> = { nbsp: " ", hellip: "…", amp: "&", quot: '"', lt: "<", gt: ">", apos: "'", rsquo: "’", lsquo: "‘", ndash: "–", mdash: "—" };

// REST gives Yoast text HTML-encoded ("&nbsp;", "[&hellip;]"); GraphQL gave it decoded, and the metadata layer escapes again
const decode = (s: string | undefined) =>
  s?.replace(/&#(d+);/g, (_, n: string) => String.fromCodePoint(Number(n))).replace(/&([a-z]+);/gi, (m, n: string) => NAMED[n.toLowerCase()] ?? m);

// REST posts already carry Yoast's data (yoast_head_json); mapped to the same shape the GraphQL seo gives, so the post page needs no second request
export function yoastToSeo(y: YoastHead | undefined): WPSeo | null {
  if (!y?.title) return null;
  const img = y.og_image?.[0];
  const reading = parseInt(y.twitter_misc?.["Est. reading time"] ?? "", 10);
  return {
    title: decode(y.title) ?? null,
    metaDesc: decode(y.description) ?? null,
    canonical: y.canonical ?? null,
    metaRobotsNoindex: y.robots?.index ?? null,
    metaRobotsNofollow: y.robots?.follow ?? null,
    opengraphTitle: decode(y.og_title) ?? null,
    opengraphDescription: decode(y.og_description) ?? null,
    opengraphType: y.og_type ?? null,
    opengraphSiteName: y.og_site_name ?? null,
    opengraphModifiedTime: y.article_modified_time ?? null,
    readingTime: Number.isFinite(reading) ? reading : null,
    opengraphImage: img ? { sourceUrl: img.url, mediaDetails: img.width && img.height ? { width: img.width, height: img.height } : null } : null,
    twitterTitle: decode(y.twitter_title) ?? null,
    twitterDescription: decode(y.twitter_description) ?? null,
    twitterImage: y.twitter_image ? { sourceUrl: y.twitter_image } : null,
    schema: y.schema ? { raw: JSON.stringify(y.schema) } : null,
  };
}
