// src/types/seo.ts
export type SeoSource = "page" | "post" | "product" | "productCategory" | "productBrand";

export interface WPSeo {
  title: string | null;
  metaDesc: string | null;
  canonical: string | null;
  metaRobotsNoindex: string | null;
  metaRobotsNofollow: string | null;
  opengraphTitle: string | null;
  opengraphDescription: string | null;
  opengraphType: string | null;
  opengraphImage: { sourceUrl: string } | null;
  twitterTitle: string | null;
  twitterDescription: string | null;
  twitterImage: { sourceUrl: string } | null;
  schema: { raw: string } | null;
}
