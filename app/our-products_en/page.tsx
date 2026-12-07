// app/our-products_en/page.tsx
import { Suspense } from "react";
import JsonLd from "@/components/seo/JsonLd";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ProductsGridSkeleton from "@/components/shop/ProductsGridSkeleton";
import ListingBody from "@/components/shop/ListingBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { seoToMetadata } from "@/lib/seoMetadata";
import { DEFAULT_SORT, parseListing } from "@/lib/productSort";
import { getAllProductsPage } from "@/lib/queries/products";

export const generateMetadata = async () => seoToMetadata((await getAllProductsPage(DEFAULT_SORT)).seo, { title: "Explore our products | Ark Animal Care" });

async function OurProductsContent({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const view = parseListing(await searchParams);
  const { products, filters, seo } = await getAllProductsPage(view.sort);

  return (
    <main>
      <JsonLd seo={seo} />
      <ProductsPageHero
        breadcrumbLabel="Explore our products"
        eyebrow="Explore our products"
        heading="Care for every part of the"
        highlight="farm."
        text="Discover our range of nutrition, animal health and farm hygiene products."
      />

      <ListingBody basePath={"/our-products_en/"} filters={filters} view={view} products={products} showDisplay={false} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}

// sort / display / page come from the URL, so this part renders per request inside Suspense; the cached query still serves repeats
export default function OurProductsPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-[1460px] px-6 py-14"><ProductsGridSkeleton /></main>}>
      <OurProductsContent {...props} />
    </Suspense>
  );
}
