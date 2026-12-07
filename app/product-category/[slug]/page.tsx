// app/product-category/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seoToMetadata } from "@/lib/seoMetadata";
import JsonLd from "@/components/seo/JsonLd";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ListingBody from "@/components/shop/ListingBody";
import TeamCTA from "@/components/layout/TeamCTA";
import type { SearchParams } from "@/lib/productSort";
import { getCategoryGrid, getCategoryHead } from "@/lib/queries/products";
import { getCategorySlugs } from "@/lib/queries/staticParams";

// Pre-render at build so the first visit is served from cache
export const generateStaticParams = getCategorySlugs;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return seoToMetadata((await getCategoryHead((await params).slug)).seo);
}

// call 1 (head: hero, tabs, banner) paints the first screen; call 2 (grid, reads sort/page from the URL) streams in below it
export default async function ProductCategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<SearchParams> }) {
  const { slug } = await params;
  const { group: category, filters, seo } = await getCategoryHead(slug);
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

      <ListingBody basePath={`/product-category/${category.slug}/`} filters={filters} searchParams={searchParams} load={(sort) => getCategoryGrid(slug, sort)} banner={category.image} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}
