// src/lib/queries/products.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchWPRest } from "@/lib/wpRest";
import { fetchGraphQL } from "@/lib/graphql-client";
import { productTags } from "@/lib/cacheTags";
import { sortById, toGraphQLOrderby, type SortChoice } from "@/lib/productSort";
import type { ProductDocuments, WCProduct } from "@/types/product";
import type { FilterPill, ListProduct, ListingGroup } from "@/types/productListing";

// Card fields only (H4.1). Same shape for category, brand and the all-products grid
const PRODUCT_NODES = "nodes { databaseId name slug image { sourceUrl altText } }";
// Filter pills live in one ACF group on the Our Products page and are shared by every listing page
const FILTER_FIELDS = `
  filterCategories { nodes { ... on ProductCategory { name slug } } }
  filterBrands { nodes { ... on ProductBrand { name slug } } }`;
const FILTERS_PAGE = `page(id: "/our-products_en/", idType: URI) { ourProductsAcfHeadless { ${FILTER_FIELDS} } }`;

// Archives hide WooCommerce "exclude-from-catalog" products, same as WordPress; the all-products grid shows everything
const ALL_QUERY = `query OurProducts($orderby: [ProductsOrderbyInput]) { page(id: "/our-products_en/", idType: URI) { ourProductsAcfHeadless {
  ${FILTER_FIELDS}
  gridCategory { nodes { ... on ProductCategory { products(first: 100, where: { orderby: $orderby }) { ${PRODUCT_NODES} } } } }
} } }`;
const CATEGORY_QUERY = `query ProductCategoryPage($slug: ID!, $orderby: [ProductsOrderbyInput]) {
  productCategory(id: $slug, idType: SLUG) { name slug image { sourceUrl altText } products(first: 100, where: { visibility: CATALOG, orderby: $orderby }) { ${PRODUCT_NODES} } }
  ${FILTERS_PAGE}
}`;
const BRAND_QUERY = `query ProductBrandPage($slug: ID!, $orderby: [ProductsOrderbyInput]) {
  productBrand(id: $slug, idType: SLUG) { name slug image { sourceUrl altText } products(first: 100, where: { visibility: CATALOG, orderby: $orderby }) { ${PRODUCT_NODES} } }
  ${FILTERS_PAGE}
}`;

type Nodes<T> = { nodes: T[] } | null;
type FilterAcf = {
  filterCategories: Nodes<{ name: string; slug: string }>;
  filterBrands: Nodes<{ name: string; slug: string }>;
};
type Group = { name: string; slug: string; image: ListingGroup["image"]; products: Nodes<ListProduct> };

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
    page: { ourProductsAcfHeadless: (FilterAcf & { gridCategory: Nodes<{ products: Nodes<ListProduct> }> }) | null } | null;
  }>(ALL_QUERY, { orderby: toGraphQLOrderby(sort) }, productTags("page:our-products", "categories", "brands"));
  const acf = data.page?.ourProductsAcfHeadless;
  const products = sortById((acf?.gridCategory?.nodes ?? []).flatMap((c) => c.products?.nodes ?? []), sort);
  return { products, filters: toPills(acf) };
}

export async function getCategoryPage(slug: string, sort: SortChoice) {
  "use cache";
  cacheTag(...productTags(`category:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productCategory: Group | null; page: { ourProductsAcfHeadless: FilterAcf | null } | null }>(
    CATEGORY_QUERY,
    { slug, orderby: toGraphQLOrderby(sort) },
    productTags(`category:${slug}`, "categories", "brands"),
  );
  return { group: toGroup(data.productCategory, sort), filters: toPills(data.page?.ourProductsAcfHeadless) };
}

export async function getBrandPage(slug: string, sort: SortChoice) {
  "use cache";
  cacheTag(...productTags(`brand:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const data = await fetchGraphQL<{ productBrand: Group | null; page: { ourProductsAcfHeadless: FilterAcf | null } | null }>(
    BRAND_QUERY,
    { slug, orderby: toGraphQLOrderby(sort) },
    productTags(`brand:${slug}`, "categories", "brands"),
  );
  return { group: toGroup(data.productBrand, sort), filters: toPills(data.page?.ourProductsAcfHeadless) };
}

// Product + related (same first category) in one cached call, since the Store API doesn't nest related items
export async function getProductPage(slug: string) {
  "use cache";
  cacheTag(...productTags(`product:${slug}`));
  cacheLife("hours");

  const [product] = await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?slug=${slug}`);
  if (!product) return { product: null, related: [] as WCProduct[], documents: null as ProductDocuments | null };
  // optional — endpoint missing/failing must not break the product page
  const documents = await fetchWPRest<ProductDocuments>(`/ark-headless/v1/product-documents?slug=${slug}`).catch(() => null);
  // some products keep their description in Avia builder shortcodes (e.g. testimonials) — the Store API returns it empty,
  // but wp/v2 content.rendered has the rendered HTML
  if (!product.description?.trim()) {
    const [post] = await fetchWPRest<{ content: { rendered: string } }[]>(`/wp/v2/product?slug=${slug}&_fields=content`).catch(() => []);
    product.description = post?.content.rendered ?? "";
  }
  const firstCategory = product.categories[0]?.slug;
  const related = firstCategory
    ? await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?category=${firstCategory}&per_page=5&exclude[]=${product.id}&_fields=name,slug,images`)
    : [];
  return { product, related, documents };
}
