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

// Archives hide WooCommerce "exclude-from-catalog" products, same as WordPress; the all-products grid shows everything
const ALL_QUERY = `query OurProducts($orderby: [ProductsOrderbyInput]) { page(id: "/our-products_en/", idType: URI) { ${SEO_FIELDS} ourProductsAcfHeadless {
  ${FILTER_FIELDS}
  gridCategory { nodes { ... on ProductCategory { products(first: 100, where: { orderby: $orderby }) { ${PRODUCT_NODES} } } } }
} } }`;
const CATEGORY_QUERY = `query ProductCategoryPage($slug: ID!, $orderby: [ProductsOrderbyInput]) {
  productCategory(id: $slug, idType: SLUG) { ${SEO_FIELDS_TAXONOMY} name slug image { sourceUrl altText } products(first: 100, where: { visibility: CATALOG, orderby: $orderby }) { ${PRODUCT_NODES} } }
  ${FILTERS_PAGE}
}`;
const BRAND_QUERY = `query ProductBrandPage($slug: ID!, $orderby: [ProductsOrderbyInput]) {
  productBrand(id: $slug, idType: SLUG) { ${SEO_FIELDS_TAXONOMY} name slug image { sourceUrl altText } products(first: 100, where: { visibility: CATALOG, orderby: $orderby }) { ${PRODUCT_NODES} } }
  ${FILTERS_PAGE}
}`;

type Nodes<T> = { nodes: T[] } | null;
type FilterAcf = {
  filterCategories: Nodes<{ name: string; slug: string }>;
  filterBrands: Nodes<{ name: string; slug: string }>;
};
type Group = { seo: WPSeo | null; name: string; slug: string; image: ListingGroup["image"]; products: Nodes<ListProduct> };

// Pills: "All products" first, then categories, then brands, in the order the admin picked them
function toPills(acf: FilterAcf | null | undefined): FilterPill[] {
  return [
    { label: "All products", href: "/our-products_en/" },
    ...(acf?.filterCategories?.nodes ?? []).map((c) => ({ label: c.name, href: `/product-category/${c.slug}/` })),
    ...(acf?.filterBrands?.nodes ?? []).map((b) => ({ label: b.name, href: `/brand/${b.slug}/` })),
  ];
}

function toGroup(g: Group | null, sort: SortChoice): ListingGroup | null {
  return g ? { name: g.name, slug: g.slug, image: g.image, products: sortById(g.products?.nodes ?? [], sort) } : null;
}

// One GraphQL call per page: filters + products come back together, hourly refresh
export async function getAllProductsPage(sort: SortChoice) {
  "use cache";
  cacheTag(...productTags("page:our-products", "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{
    page: { seo: WPSeo | null; ourProductsAcfHeadless: (FilterAcf & { gridCategory: Nodes<{ products: Nodes<ListProduct> }> }) | null } | null;
  }>(ALL_QUERY, { orderby: toGraphQLOrderby(sort) });
  const acf = data.page?.ourProductsAcfHeadless;
  const products = sortById((acf?.gridCategory?.nodes ?? []).flatMap((c) => c.products?.nodes ?? []), sort);
  return { products, filters: toPills(acf), seo: data.page?.seo ?? null };
}

export async function getCategoryPage(slug: string, sort: SortChoice) {
  "use cache";
  cacheTag(...productTags(`category:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productCategory: Group | null; page: { ourProductsAcfHeadless: FilterAcf | null } | null }>(
    CATEGORY_QUERY,
    { slug, orderby: toGraphQLOrderby(sort) },
  );
  return { group: toGroup(data.productCategory, sort), filters: toPills(data.page?.ourProductsAcfHeadless), seo: data.productCategory?.seo ?? null };
}

export async function getBrandPage(slug: string, sort: SortChoice) {
  "use cache";
  cacheTag(...productTags(`brand:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productBrand: Group | null; page: { ourProductsAcfHeadless: FilterAcf | null } | null }>(
    BRAND_QUERY,
    { slug, orderby: toGraphQLOrderby(sort) },
  );
  return { group: toGroup(data.productBrand, sort), filters: toPills(data.page?.ourProductsAcfHeadless), seo: data.productBrand?.seo ?? null };
}
