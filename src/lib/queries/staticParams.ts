// src/lib/queries/staticParams.ts
import { fetchGraphQL } from "@/lib/graphql-client";

type SlugNodes = { nodes: { slug: string }[] } | null;

// Slugs only, so build can pre-render every product/category/brand page and the first visit is already cached
const QUERY = `{
  products(first: 200) { nodes { slug } }
  productCategories(first: 100) { nodes { slug } }
  productBrands(first: 100) { nodes { slug } }
}`;

// Build runs the 3 generateStaticParams together; share one WP call between them
let pending: ReturnType<typeof fetchSlugs> | null = null;
async function fetchSlugs() {
  const data = await fetchGraphQL<{ products: SlugNodes; productCategories: SlugNodes; productBrands: SlugNodes }>(QUERY);
  const pick = (n: SlugNodes) => (n?.nodes ?? []).map((x) => ({ slug: x.slug }));
  return { products: pick(data.products), categories: pick(data.productCategories), brands: pick(data.productBrands) };
}
function loadSlugs() {
  pending ??= fetchSlugs().catch((e) => {
    pending = null;
    throw e;
  });
  return pending;
}

export const getProductSlugs = async () => (await loadSlugs()).products;
export const getCategorySlugs = async () => (await loadSlugs()).categories;
export const getBrandSlugs = async () => (await loadSlugs()).brands;
