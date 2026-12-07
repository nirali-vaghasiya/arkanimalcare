// src/lib/queries/products.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { productTags } from "@/lib/cacheTags";
import { SEO_FIELDS, SEO_FIELDS_TAXONOMY } from "@/lib/queries/seo";
import type { WPSeo } from "@/types/seo";
import { sortById, toGraphQLOrderby, type SortChoice } from "@/lib/productSort";
import type { FilterPill, ListProduct, ListingGroup } from "@/types/productListing";

// Card fields only (H4.1). Same shape for category, brand and the all-products grid
const PRODUCT_NODES = "nodes { databaseId name slug image { sourceUrl altText } }";
// Filter pills live in one ACF group on the Our Products page and are shared by every listing page
const FILTER_FIELDS = `
  filterCategories { nodes { ... on ProductCategory { name slug } } }
  filterBrands { nodes { ... on ProductBrand { name slug } } }`;
const FILTERS_PAGE = `page(id: "/our-products_en/", idType: URI) { ourProductsAcfHeadless { ${FILTER_FIELDS} } }`;

// Archives hide WooCommerce "exclude-from-catalog" products, same as WordPress; the all-products grid shows everything.
// Each page = 2 cached calls: HEAD (hero, tabs, banner, seo) paints the first screen, PRODUCTS (the grid) streams in below it.
const ALL_HEAD = `query OurProductsHead { page(id: "/our-products_en/", idType: URI) { ${SEO_FIELDS} ourProductsAcfHeadless { ${FILTER_FIELDS} } } }`;
const ALL_PRODUCTS = `query OurProductsGrid($orderby: [ProductsOrderbyInput]) { page(id: "/our-products_en/", idType: URI) { ourProductsAcfHeadless {
  gridCategory { nodes { ... on ProductCategory { products(first: 100, where: { orderby: $orderby }) { ${PRODUCT_NODES} } } } }
} } }`;
const termHead = (type: "productCategory" | "productBrand", op: string) => `query ${op}($slug: ID!) {
  ${type}(id: $slug, idType: SLUG) { ${SEO_FIELDS_TAXONOMY} name slug image { sourceUrl altText } }
  ${FILTERS_PAGE}
}`;
const termProducts = (type: "productCategory" | "productBrand", op: string) => `query ${op}($slug: ID!, $orderby: [ProductsOrderbyInput]) {
  ${type}(id: $slug, idType: SLUG) { products(first: 100, where: { visibility: CATALOG, orderby: $orderby }) { ${PRODUCT_NODES} } }
}`;

type Nodes<T> = { nodes: T[] } | null;
type FilterAcf = {
  filterCategories: Nodes<{ name: string; slug: string }>;
  filterBrands: Nodes<{ name: string; slug: string }>;
};
type Term = { seo: WPSeo | null; name: string; slug: string; image: ListingGroup["image"] };
type TermProducts = { products: Nodes<ListProduct> } | null;

// Pills: "All products" first, then categories, then brands, in the order the admin picked them
function toPills(acf: FilterAcf | null | undefined): FilterPill[] {
  return [
    { label: "All products", href: "/our-products_en/" },
    ...(acf?.filterCategories?.nodes ?? []).map((c) => ({ label: c.name, href: `/product-category/${c.slug}/` })),
    ...(acf?.filterBrands?.nodes ?? []).map((b) => ({ label: b.name, href: `/brand/${b.slug}/` })),
  ];
}

const toHead = (g: Term | null, acf: FilterAcf | null | undefined) => ({
  group: g ? { name: g.name, slug: g.slug, image: g.image } : null,
  filters: toPills(acf),
  seo: g?.seo ?? null,
});

export async function getAllProductsHead() {
  "use cache";
  cacheTag(...productTags("page:our-products", "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ page: { seo: WPSeo | null; ourProductsAcfHeadless: FilterAcf | null } | null }>(ALL_HEAD);
  return { filters: toPills(data.page?.ourProductsAcfHeadless), seo: data.page?.seo ?? null };
}

export async function getAllProductsGrid(sort: SortChoice): Promise<ListProduct[]> {
  "use cache";
  cacheTag(...productTags("page:our-products", "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ page: { ourProductsAcfHeadless: { gridCategory: Nodes<{ products: Nodes<ListProduct> }> } | null } | null }>(ALL_PRODUCTS, { orderby: toGraphQLOrderby(sort) });
  return sortById((data.page?.ourProductsAcfHeadless?.gridCategory?.nodes ?? []).flatMap((c) => c.products?.nodes ?? []), sort);
}

export async function getCategoryHead(slug: string) {
  "use cache";
  cacheTag(...productTags(`category:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productCategory: Term | null; page: { ourProductsAcfHeadless: FilterAcf | null } | null }>(termHead("productCategory", "ProductCategoryHead"), { slug });
  return toHead(data.productCategory, data.page?.ourProductsAcfHeadless);
}

export async function getCategoryGrid(slug: string, sort: SortChoice): Promise<ListProduct[]> {
  "use cache";
  cacheTag(...productTags(`category:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productCategory: TermProducts }>(termProducts("productCategory", "ProductCategoryGrid"), { slug, orderby: toGraphQLOrderby(sort) });
  return sortById(data.productCategory?.products?.nodes ?? [], sort);
}

export async function getBrandHead(slug: string) {
  "use cache";
  cacheTag(...productTags(`brand:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productBrand: Term | null; page: { ourProductsAcfHeadless: FilterAcf | null } | null }>(termHead("productBrand", "ProductBrandHead"), { slug });
  return toHead(data.productBrand, data.page?.ourProductsAcfHeadless);
}

export async function getBrandGrid(slug: string, sort: SortChoice): Promise<ListProduct[]> {
  "use cache";
  cacheTag(...productTags(`brand:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productBrand: TermProducts }>(termProducts("productBrand", "ProductBrandGrid"), { slug, orderby: toGraphQLOrderby(sort) });
  return sortById(data.productBrand?.products?.nodes ?? [], sort);
}
