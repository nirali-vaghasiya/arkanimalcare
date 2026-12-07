// src/lib/queries/relatedProducts.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { productTags } from "@/lib/cacheTags";
import { toImage, type GqlImage } from "@/lib/queries/productPage";
import type { WCProduct } from "@/types/product";

interface GqlRelated {
  databaseId: number;
  name: string;
  slug: string;
  image: GqlImage | null;
}

// own query so the product's first screen never waits for this below-the-fold list
const RELATED_QUERY = `query RelatedProducts($slug: ID!) {
  product(id: $slug, idType: SLUG) {
    productCategories(first: 1) { nodes {
      products(first: 6, where: { visibility: CATALOG, orderby: [{ field: DATE, order: DESC }] }) { nodes { databaseId name slug image { sourceUrl altText } } }
    } }
  }
}`;

export async function getRelatedProducts(slug: string): Promise<WCProduct[]> {
  "use cache";
  cacheTag(...productTags(`product:${slug}`));
  cacheLife("hours");

  const data = await fetchGraphQL<{ product: { productCategories: { nodes: { products: { nodes: GqlRelated[] } | null }[] } | null } | null }>(RELATED_QUERY, { slug });
  const nodes = data.product?.productCategories?.nodes[0]?.products?.nodes ?? [];
  return nodes
    .filter((r) => r.slug !== slug)
    .slice(0, 4)
    .map((r) => ({ id: r.databaseId, name: r.name, slug: r.slug, permalink: "", short_description: "", description: "", images: r.image ? [toImage(r.image)] : [], categories: [], brands: [] }));
}
