// src/lib/queries/products.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchWPRest } from "@/lib/wpRest";
import { productTags } from "@/lib/cacheTags";
import type { WCProduct, WCProductTerm } from "@/types/product";

// Store API honours _fields; cards need only these, payload drops ~60%
const CARD_FIELDS = "name,slug,images";

export interface FilterPill {
  label: string;
  href: string;
}

export interface ProductGroup {
  name: string;
  slug: string;
  products: WCProduct[];
}

// Pill nav on every listing page; built from live categories + brands, no hardcoded list
async function loadFilterPills(): Promise<FilterPill[]> {
  const [categories, brands] = await Promise.all([
    fetchWPRest<WCProductTerm[]>(`/wc/store/v1/products/categories?per_page=100&_fields=name,slug`),
    fetchWPRest<WCProductTerm[]>(`/wc/store/v1/products/brands?per_page=100&_fields=name,slug`),
  ]);
  return [
    { label: "All products", href: "/our-products_en/" },
    ...categories.map((c) => ({ label: c.name, href: `/product-category/${c.slug}/` })),
    ...brands.map((b) => ({ label: b.name, href: `/brand/${b.slug}/` })),
  ];
}

// One cached call per page: everything the page needs comes back together, hourly refresh
export async function getAllProductsPage() {
  "use cache";
  cacheTag(...productTags("page:our-products", "categories", "brands"));
  cacheLife("hours");

  const [products, filters] = await Promise.all([
    fetchWPRest<WCProduct[]>(`/wc/store/v1/products?per_page=100&_fields=${CARD_FIELDS}`),
    loadFilterPills(),
  ]);
  return { products, filters };
}

export async function getCategoryPage(slug: string) {
  "use cache";
  cacheTag(...productTags(`category:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const [products, filters] = await Promise.all([
    fetchWPRest<WCProduct[]>(`/wc/store/v1/products?category=${slug}&per_page=100&_fields=${CARD_FIELDS},categories`),
    loadFilterPills(),
  ]);
  // Category name comes off the products' own `categories` field, no second lookup
  const found = products[0]?.categories.find((c) => c.slug === slug);
  const group: ProductGroup | null = found ? { name: found.name, slug: found.slug, products } : null;
  return { group, filters };
}

export async function getBrandPage(slug: string) {
  "use cache";
  cacheTag(...productTags(`brand:${slug}`, "categories", "brands"));
  cacheLife("hours");

  const [products, filters] = await Promise.all([
    fetchWPRest<WCProduct[]>(`/wc/store/v1/products?brand=${slug}&per_page=100&_fields=${CARD_FIELDS},brands`),
    loadFilterPills(),
  ]);
  const found = products[0]?.brands.find((b) => b.slug === slug);
  const group: ProductGroup | null = found ? { name: found.name, slug: found.slug, products } : null;
  return { group, filters };
}

// Product + related (same first category) in one cached call, since the Store API doesn't nest related items
export async function getProductPage(slug: string) {
  "use cache";
  cacheTag(...productTags(`product:${slug}`));
  cacheLife("hours");

  const [product] = await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?slug=${slug}`);
  if (!product) return { product: null, related: [] as WCProduct[] };
  const firstCategory = product.categories[0]?.slug;
  const related = firstCategory
    ? await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?category=${firstCategory}&per_page=5&exclude[]=${product.id}&_fields=${CARD_FIELDS}`)
    : [];
  return { product, related };
}
