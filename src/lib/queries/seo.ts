// src/lib/queries/seo.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { TAG_ALL } from "@/lib/cacheTags";
import type { SeoSource, WPSeo } from "@/types/seo";

const SEO_FIELDS = `seo { title metaDesc canonical metaRobotsNoindex metaRobotsNofollow
  opengraphTitle opengraphDescription opengraphType opengraphImage { sourceUrl }
  twitterTitle twitterDescription twitterImage { sourceUrl } schema { raw } }`;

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
  cacheLife("hours");

  const { field, idType } = ROOT[source];
  const query = `query Seo($id: ID!) { ${field}(id: $id, idType: ${idType}) { ${SEO_FIELDS} } }`;
  const data = await fetchGraphQL<Record<string, { seo: WPSeo | null } | null>>(query, { id }, tags);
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
