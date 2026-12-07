// src/lib/queries/seo.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { TAG_ALL } from "@/lib/cacheTags";
import type { SeoSource, WPSeo } from "@/types/seo";

const seoFields = (reading: string) => `seo { title metaDesc canonical metaRobotsNoindex metaRobotsNofollow
  opengraphTitle opengraphDescription opengraphType opengraphSiteName opengraphModifiedTime ${reading}
  opengraphImage { sourceUrl altText mediaDetails { width height } }
  twitterTitle twitterDescription twitterImage { sourceUrl altText } schema { raw } }`;

export const SEO_FIELDS = seoFields("readingTime");
// taxonomy seo (category/brand) has no readingTime in WPGraphQL; asking for it fails the whole query
export const SEO_FIELDS_TAXONOMY = seoFields("");

// Fixed map: the query text is never built from user input
const ROOT: Record<SeoSource, { field: string; idType: "URI" | "SLUG" }> = {
  page: { field: "page", idType: "URI" },
  post: { field: "post", idType: "SLUG" },
  product: { field: "product", idType: "SLUG" },
  productCategory: { field: "productCategory", idType: "SLUG" },
  productBrand: { field: "productBrand", idType: "SLUG" },
};

const TAG_FAMILY: Record<SeoSource, string> = {
  page: "page",
  post: "post",
  product: "product",
  productCategory: "category",
  productBrand: "brand",
};

async function loadSeo(source: SeoSource, id: string): Promise<WPSeo | null> {
  "use cache";
  const tags = [TAG_ALL, "seo", `${TAG_FAMILY[source]}:${id.replace(/\//g, "") || "home"}`];
  cacheTag(...tags);
  cacheLife("weeks");

  const { field, idType } = ROOT[source];
  const fields = source === "productCategory" || source === "productBrand" ? SEO_FIELDS_TAXONOMY : SEO_FIELDS;
  const query = `query Seo($id: ID!) { ${field}(id: $id, idType: ${idType}) { ${fields} } }`;
  const data = await fetchGraphQL<Record<string, { seo: WPSeo | null } | null>>(query, { id });
  return data[field]?.seo ?? null;
}

// A failed call is never cached (inner throws); callers then use their own fallback metadata
export async function getSeo(source: SeoSource, id: string): Promise<WPSeo | null> {
  try {
    return await loadSeo(source, id);
  } catch {
    return null;
  }
}
