// src/lib/queries/productTemplate.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { productTags } from "@/lib/cacheTags";
import { parseProductTemplate, TEMPLATE_META_KEYS, type MetaItem } from "@/lib/parseProductTemplate";
import type { ProductTemplate } from "@/types/productTemplate";

// REST has no postmeta; WPGraphQL metaData is the only public way to read the _arkpt_* template fields
const TEMPLATE_QUERY = `query ProductTemplate($slug: ID!, $keys: [String]) {
  product(id: $slug, idType: SLUG) { metaData(keysIn: $keys) { key value } }
}`;

async function loadTemplateMeta(slug: string): Promise<MetaItem[]> {
  "use cache";
  cacheTag(...productTags(`product:${slug}`));
  cacheLife("hours");

  const data = await fetchGraphQL<{ product: { metaData: MetaItem[] } | null }>(TEMPLATE_QUERY, {
    slug,
    keys: TEMPLATE_META_KEYS,
  }, productTags(`product:${slug}`));
  return data.product?.metaData ?? [];
}

// A failed call is never cached (inner throws); the page then just falls back to the default layout
export async function getProductTemplate(slug: string): Promise<ProductTemplate | null> {
  try {
    return parseProductTemplate(await loadTemplateMeta(slug));
  } catch {
    return null;
  }
}
