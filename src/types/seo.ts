// src/types/seo.ts
export type SeoSource = "page" | "post" | "product" | "productCategory" | "productBrand";

export interface WPSeoImage {
  sourceUrl: string;
  altText?: string | null;
  mediaDetails?: { width: number; height: number } | null;
}

export interface WPSeo {
  title: string | null;
  metaDesc: string | null;
  canonical: string | null;
  metaRobotsNoindex: string | null;
  metaRobotsNofollow: string | null;
  opengraphTitle: string | null;
  opengraphDescription: string | null;
  opengraphType: string | null;
  opengraphSiteName: string | null;
  opengraphModifiedTime: string | null;
  readingTime: number | null;
  opengraphImage: WPSeoImage | null;
  twitterTitle: string | null;
  twitterDescription: string | null;
  twitterImage: WPSeoImage | null;
  schema: { raw: string } | null;
}
