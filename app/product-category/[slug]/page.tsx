// app/product-category/[slug]/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import { seoToMetadata } from "@/lib/seoMetadata";
import { DEFAULT_SORT } from "@/lib/productSort";
import JsonLd from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ProductsGridSkeleton from "@/components/shop/ProductsGridSkeleton";
import ListingBody from "@/components/shop/ListingBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { parseListing } from "@/lib/productSort";
import { getCategoryPage } from "@/lib/queries/products";
import { getCategorySlugs } from "@/lib/queries/staticParams";

async function ProductCategoryContent({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const view = parseListing(await searchParams);
  const { slug } = await params;
  const { group: category, filters, seo } = await getCategoryPage(slug, view.sort);
  if (!category) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <ProductsPageHero
        breadcrumbLabel={category.name}
        eyebrow="Explore the range"
        heading=""
        highlight={category.name}
        text="Find practical products for the animals you care for."
        heroImage={category.image ? { src: category.image.sourceUrl, alt: category.image.altText || category.name } : undefined}
      />

      <ListingBody basePath={`/product-category/${category.slug}/`} filters={filters} view={view} products={category.products} banner={category.image} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}

// Pre-render at build so the first visit is served from cache
export const generateStaticParams = getCategorySlugs;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  // default sort = the entry a plain visit already cached, so metadata costs no extra WP call
  return seoToMetadata((await getCategoryPage((await params).slug, DEFAULT_SORT)).seo);
}

// sort / display / page come from the URL, so this part renders per request inside Suspense; the cached query still serves repeats
export default function ProductCategoryPage(props: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-[1460px] px-6 py-14"><ProductsGridSkeleton /></main>}>
      <ProductCategoryContent {...props} />
    </Suspense>
  );
}
