// src/lib/seoMetadata.ts
import type { Metadata } from "next";
import { getSeo } from "@/lib/queries/seo";
import type { SeoSource, WPSeo } from "@/types/seo";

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

export function seoToMetadata(seo: WPSeo | null, fallback: Metadata = {}): Metadata {
  if (!seo?.title) return fallback;
  const description = seo.metaDesc || (typeof fallback.description === "string" ? fallback.description : undefined);
  const ogImage = seo.opengraphImage?.sourceUrl;
  const twImage = seo.twitterImage?.sourceUrl ?? ogImage;
  const canonical = toPath(seo.canonical);

  return {
    title: { absolute: seo.title },
    // undefined keys are left out so the layout's default description still applies
    ...(description ? { description } : {}),
    alternates: canonical ? { canonical } : undefined,
    robots: { index: seo.metaRobotsNoindex !== "noindex", follow: seo.metaRobotsNofollow !== "nofollow" },
    openGraph: {
      title: seo.opengraphTitle || seo.title,
      description: seo.opengraphDescription || description,
      url: canonical,
      type: seo.opengraphType === "article" ? "article" : "website",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: twImage ? "summary_large_image" : "summary",
      title: seo.twitterTitle || seo.opengraphTitle || seo.title,
      description: seo.twitterDescription || seo.opengraphDescription || description,
      images: twImage ? [twImage] : undefined,
    },
  };
}

export async function getSeoMetadata(source: SeoSource, id: string, fallback: Metadata = {}): Promise<Metadata> {
  return seoToMetadata(await getSeo(source, id), fallback);
}

// WP page by its path, e.g. "/about-us/"; "/" is the home page
export const pageSeo = (uri: string, fallback: Metadata = {}) => getSeoMetadata("page", uri, fallback);
