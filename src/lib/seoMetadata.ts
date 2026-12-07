// src/lib/seoMetadata.ts
import type { Metadata } from "next";
import { getSeo } from "@/lib/queries/seo";
import type { SeoSource, WPSeo, WPSeoImage } from "@/types/seo";

// Yoast gives WP-domain URLs; Next serves its own domain, so only the path is kept
function toPath(url: string | null): string | undefined {
  if (!url) return undefined;
  try {
    // Next redirects /x/ to /x, so the canonical must not keep WP's trailing slash
    const path = new URL(url).pathname;
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
  } catch {
    return undefined;
  }
}

// WP social tags use the plain page title ("AMINOFEED"), while <title> carries the " - Site" suffix
function plainTitle(title: string, siteName: string | null): string {
  if (!siteName) return title;
  const suffix = ` - ${siteName}`;
  return title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
}

const toImage = (img: WPSeoImage | null) =>
  img
    ? {
        url: img.sourceUrl,
        ...(img.altText ? { alt: img.altText } : {}),
        ...(img.mediaDetails ? { width: img.mediaDetails.width, height: img.mediaDetails.height } : {}),
      }
    : undefined;

export function seoToMetadata(seo: WPSeo | null, fallback: Metadata = {}): Metadata {
  if (!seo?.title) return fallback;
  const canonical = toPath(seo.canonical);
  const socialTitle = plainTitle(seo.opengraphTitle || seo.title, seo.opengraphSiteName);
  const socialDesc = seo.opengraphDescription || undefined;
  const ogImage = toImage(seo.opengraphImage);
  const twImage = toImage(seo.twitterImage) ?? ogImage;
  const isArticle = seo.opengraphType === "article";

  return {
    title: { absolute: seo.title },
    // WP prints no meta description when Yoast has none, so none is printed here either
    description: seo.metaDesc || null,
    alternates: canonical ? { canonical } : undefined,
    robots: {
      index: seo.metaRobotsNoindex !== "noindex",
      follow: seo.metaRobotsNofollow !== "nofollow",
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    openGraph: {
      title: socialTitle,
      description: socialDesc,
      url: canonical,
      siteName: seo.opengraphSiteName || undefined,
      images: ogImage ? [ogImage] : undefined,
      ...(isArticle
        ? { type: "article" as const, ...(seo.opengraphModifiedTime ? { modifiedTime: seo.opengraphModifiedTime } : {}) }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary", // same as WP (Enfold theme)
      title: seo.twitterTitle || socialTitle,
      description: seo.twitterDescription || socialDesc,
      images: twImage ? [twImage] : undefined,
    },
    other: seo.readingTime
      ? { "twitter:label1": "Estimated reading time", "twitter:data1": `${seo.readingTime} minutes` }
      : undefined,
  };
}

export async function getSeoMetadata(source: SeoSource, id: string, fallback: Metadata = {}): Promise<Metadata> {
  return seoToMetadata(await getSeo(source, id), fallback);
}

// WP page by its path, e.g. "/about-us/"; "/" is the home page
export const pageSeo = (uri: string, fallback: Metadata = {}) => getSeoMetadata("page", uri, fallback);
