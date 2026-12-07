// app/brand/[slug]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ProductsGridSkeleton from "@/components/shop/ProductsGridSkeleton";
import ListingBody from "@/components/shop/ListingBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { parseListing } from "@/lib/productSort";
import { getBrandPage } from "@/lib/queries/products";

async function ProductBrandContent({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const view = parseListing(await searchParams);
  const { slug } = await params;
  const { group: brand, filters } = await getBrandPage(slug, view.sort);
  if (!brand) notFound();

  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel={brand.name}
        eyebrow="Explore the range"
        heading=""
        highlight={brand.name}
        text="Find practical products for the animals you care for."
        heroImage={brand.image ? { src: brand.image.sourceUrl, alt: brand.image.altText || brand.name } : undefined}
      />

      <ListingBody basePath={`/brand/${brand.slug}/`} filters={filters} view={view} products={brand.products} banner={brand.image} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}

// sort / display / page come from the URL, so this part renders per request inside Suspense; the cached query still serves repeats
export default function ProductBrandPage(props: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-[1460px] px-6 py-14"><ProductsGridSkeleton /></main>}>
      <ProductBrandContent {...props} />
    </Suspense>
  );
}
