// app/brand/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seoToMetadata } from "@/lib/seoMetadata";
import JsonLd from "@/components/seo/JsonLd";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ListingBody from "@/components/shop/ListingBody";
import TeamCTA from "@/components/layout/TeamCTA";
import type { SearchParams } from "@/lib/productSort";
import { getBrandGrid, getBrandHead } from "@/lib/queries/products";
import { getBrandSlugs } from "@/lib/queries/staticParams";

// Pre-render at build so the first visit is served from cache
export const generateStaticParams = getBrandSlugs;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return seoToMetadata((await getBrandHead((await params).slug)).seo);
}

// call 1 (head: hero, tabs, banner) paints the first screen; call 2 (grid, reads sort/page from the URL) streams in below it
export default async function ProductBrandPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<SearchParams> }) {
  const { slug } = await params;
  const { group: brand, filters, seo } = await getBrandHead(slug);
  if (!brand) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <ProductsPageHero
        breadcrumbLabel={brand.name}
        eyebrow="Explore the range"
        heading=""
        highlight={brand.name}
        text="Find practical products for the animals you care for."
        heroImage={brand.image ? { src: brand.image.sourceUrl, alt: brand.image.altText || brand.name } : undefined}
      />

      <ListingBody basePath={`/brand/${brand.slug}/`} filters={filters} searchParams={searchParams} load={(sort) => getBrandGrid(slug, sort)} banner={brand.image} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}
