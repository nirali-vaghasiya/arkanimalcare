// src/lib/queries/products.ts
import { fetchWPRest } from "@/lib/wpRest";
import type { WCProduct, WCProductTerm } from "@/types/product";

const DAY = 86400; // 1 day cache, per project ask

// one REST call — the public WooCommerce Store API, no consumer keys needed
export async function getProductBySlug(slug: string): Promise<WCProduct | null> {
  const products = await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?slug=${slug}`, DAY);
  return products[0] ?? null;
}

export interface ProductGroup {
  name: string;
  slug: string;
  products: WCProduct[];
}

// one REST call — category name/slug come off the first product's own `categories` field, no second lookup needed
export async function getProductsByCategory(slug: string): Promise<ProductGroup | null> {
  const products = await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?category=${slug}&per_page=100`, DAY);
  const category = products[0]?.categories.find((c) => c.slug === slug);
  return category ? { name: category.name, slug: category.slug, products } : null;
}

// one REST call — same pattern for brands
export async function getProductsByBrand(slug: string): Promise<ProductGroup | null> {
  const products = await fetchWPRest<WCProduct[]>(`/wc/store/v1/products?brand=${slug}&per_page=100`, DAY);
  const brand = products[0]?.brands.find((b) => b.slug === slug);
  return brand ? { name: brand.name, slug: brand.slug, products } : null;
}

// one REST call — every product, for the "all products" listing page
export async function getAllProducts(): Promise<WCProduct[]> {
  return fetchWPRest<WCProduct[]>(`/wc/store/v1/products?per_page=100`, DAY);
}

// one REST call — live category list, replaces the hardcoded categoryFilters pill array
export async function getAllCategories(): Promise<WCProductTerm[]> {
  return fetchWPRest<WCProductTerm[]>(`/wc/store/v1/products/categories?per_page=100`, DAY);
}

// one REST call — live brand list, e.g. "Bolus Range" shows up as a filter pill automatically
export async function getAllBrands(): Promise<WCProductTerm[]> {
  return fetchWPRest<WCProductTerm[]>(`/wc/store/v1/products/brands?per_page=100`, DAY);
}

export interface FilterPill {
  label: string;
  href: string;
}

// categories + brands fetched in parallel — builds the pill nav shown on every listing page, no hardcoded list
export async function getFilterPills(): Promise<FilterPill[]> {
  const [categories, brands] = await Promise.all([getAllCategories(), getAllBrands()]);
  return [
    { label: "All products", href: "/our-products_en/" },
    ...categories.map((c) => ({ label: c.name, href: `/product-category/${c.slug}/` })),
    ...brands.map((b) => ({ label: b.name, href: `/brand/${b.slug}/` })),
  ];
}
