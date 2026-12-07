// app/sitemap.ts
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/queries/posts";
import { getAllProductsPage } from "@/lib/queries/products";
import { parseListing } from "@/lib/productSort";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// Built routes with no WP list to read from
const STATIC_PATHS = [
  "/", "/news", "/our-products_en", "/our-team", "/about-us", "/contact-us", "/stockists", "/find-your-nearest-stockist",
  "/newsletter-subscription", "/privacy-policy", "/terms-of-sale", "/cookie-policy-eu", "/cookie-policy-uk", "/christmas-opening-hours",
  "/biotin-hoof-bolus", "/calcium-bolus", "/flash-bolus-and-nopa-bolus", "/udder-vital-bolus",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // both reads are cached; a failed WP call just leaves that group out
  const [posts, listing] = await Promise.all([
    getAllPosts().catch(() => []),
    getAllProductsPage(parseListing({}).sort).catch(() => null),
  ]);

  const paths = new Set<string>(STATIC_PATHS);
  posts.forEach((p) => paths.add(`/${p.slug}`));
  listing?.products.forEach((p) => paths.add(`/product/${p.slug}`));
  // filter pills link to every category and brand page
  listing?.filters.forEach((f) => {
    if (/^\/(product-category|brand)\//.test(f.href)) paths.add(f.href.replace(/\/+$/, ""));
  });

  return [...paths].map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
