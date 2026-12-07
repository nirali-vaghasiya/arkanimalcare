// src/lib/queries/productPage.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { fetchWPRest } from "@/lib/wpRest";
import { productTags } from "@/lib/cacheTags";
import { SEO_FIELDS } from "@/lib/queries/seo";
import { parseProductTemplate, TEMPLATE_META_KEYS, type MetaItem } from "@/lib/parseProductTemplate";
import type { ProductDocuments, WCProduct } from "@/types/product";
import type { ProductTemplate } from "@/types/productTemplate";
import type { WPSeo } from "@/types/seo";

interface GqlImage {
  databaseId?: number;
  sourceUrl: string;
  altText: string | null;
}
interface GqlTerm {
  databaseId: number;
  name: string;
  slug: string;
}
interface GqlRelated {
  databaseId: number;
  name: string;
  slug: string;
  image: GqlImage | null;
}
interface GqlProduct {
  seo: WPSeo | null;
  databaseId: number;
  name: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  image: GqlImage | null;
  galleryImages: { nodes: GqlImage[] } | null;
  productCategories: { nodes: GqlTerm[] } | null;
  // only the first category's products are fetched (the rest of the categories are just chips)
  relatedCategory: { nodes: { products: { nodes: GqlRelated[] } | null }[] } | null;
  productBrands: { nodes: GqlTerm[] } | null;
  metaData: MetaItem[] | null;
  arkExtras?: string | null;
}

// ONE GraphQL call = product + its seo + page-template meta + related (from its first category) + documents.
// arkExtras (plugin field: documents + Avia-rendered content) is optional; without it those two come from REST as a fallback.
const productQuery = (withExtras: boolean) => `query ProductPage($slug: ID!, $keys: [String]) {
  product(id: $slug, idType: SLUG) {
    ${SEO_FIELDS}
    databaseId name slug
    description(format: RENDERED) shortDescription(format: RENDERED)
    image { databaseId sourceUrl altText }
    galleryImages { nodes { databaseId sourceUrl altText } }
    productCategories { nodes { databaseId name slug } }
    relatedCategory: productCategories(first: 1) { nodes {
      products(first: 6, where: { visibility: CATALOG, orderby: [{ field: DATE, order: DESC }] }) { nodes { databaseId name slug image { sourceUrl altText } } }
    } }
    productBrands { nodes { databaseId name slug } }
    metaData(keysIn: $keys) { key value }
    ${withExtras ? "arkExtras" : ""}
  }
}`;

const toImage = (i: GqlImage) => ({ id: i.databaseId ?? 0, src: i.sourceUrl, thumbnail: i.sourceUrl, alt: i.altText ?? "", name: "" });
const toTerm = (t: GqlTerm) => ({ id: t.databaseId, name: t.name, slug: t.slug });

// same shape the old Store API gave, so the product components stay untouched
function toWCProduct(p: GqlProduct): WCProduct {
  return {
    id: p.databaseId,
    name: p.name,
    slug: p.slug,
    permalink: "",
    short_description: p.shortDescription ?? "",
    description: p.description ?? "",
    images: [p.image, ...(p.galleryImages?.nodes ?? [])].filter((i): i is GqlImage => !!i).map(toImage),
    categories: (p.productCategories?.nodes ?? []).map(toTerm),
    brands: (p.productBrands?.nodes ?? []).map(toTerm),
  };
}

export interface ProductPageData {
  product: WCProduct | null;
  related: WCProduct[];
  documents: ProductDocuments | null;
  template: ProductTemplate | null;
  seo: WPSeo | null;
}

const EMPTY: ProductPageData = { product: null, related: [], documents: null, template: null, seo: null };

async function loadProductPage(slug: string): Promise<ProductPageData> {
  "use cache";
  cacheTag(...productTags(`product:${slug}`));
  cacheLife("hours");

  const vars = { slug, keys: TEMPLATE_META_KEYS };
  type Resp = { product: GqlProduct | null };
  let bundled = true;
  let data: Resp;
  // WPGraphQL throws (instead of returning null) for an unknown slug; that is a normal 404, not a failure to retry or hide
  const unknown = (e: unknown) => e instanceof Error && e.message.includes("No product ID was found");
  try {
    data = await fetchGraphQL<Resp>(productQuery(true), vars);
  } catch (e) {
    if (unknown(e)) return EMPTY;
    // plugin field not live on WP yet: same query without it
    bundled = false;
    try {
      data = await fetchGraphQL<Resp>(productQuery(false), vars);
    } catch (e2) {
      if (unknown(e2)) return EMPTY;
      throw e2;
    }
  }
  const g = data.product;
  if (!g) return EMPTY;

  const product = toWCProduct(g);
  let documents: ProductDocuments | null = null;
  let content = "";
  const extras = bundled && g.arkExtras ? (JSON.parse(g.arkExtras) as { documents?: ProductDocuments | null; content?: string }) : null;
  if (extras) {
    documents = extras.documents ?? null;
    content = extras.content ?? "";
  } else {
    // fallback (plugin not updated): the two extra REST calls the page used before, in parallel
    [documents, content] = await Promise.all([
      fetchWPRest<ProductDocuments>(`/ark-headless/v1/product-documents?slug=${slug}`).catch(() => null),
      product.description.trim()
        ? ""
        : fetchWPRest<{ content: { rendered: string } }[]>(`/wp/v2/product?slug=${slug}&_fields=content`).then((p) => p[0]?.content.rendered ?? "").catch(() => ""),
    ]);
  }
  // some products keep their description in Avia builder shortcodes: the API returns it empty, the REST-rendered content has the HTML
  // (the theme only renders those shortcodes in a real REST request, not inside GraphQL, so a blank bundled value still needs this call; only ~4 products)
  if (!product.description.trim() && !content.trim()) {
    content = await fetchWPRest<{ content: { rendered: string } }[]>(`/wp/v2/product?slug=${slug}&_fields=content`).then((p) => p[0]?.content.rendered ?? "").catch(() => "");
  }
  if (!product.description.trim()) product.description = content;

  const first = g.relatedCategory?.nodes[0];
  const related = (first?.products?.nodes ?? [])
    .filter((r) => r.databaseId !== g.databaseId)
    .slice(0, 5)
    .map((r) => ({ id: r.databaseId, name: r.name, slug: r.slug, permalink: "", short_description: "", description: "", images: r.image ? [toImage(r.image)] : [], categories: [], brands: [] }));

  return { product, related, documents, template: parseProductTemplate(g.metaData ?? []), seo: g.seo };
}

// cache() = metadata + page body in one render share this result; a failed call is never cached (throws)
export const getProductPage = cache(loadProductPage);
