// app/our-products_en/page.tsx
import JsonLd from "@/components/seo/JsonLd";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ListingBody from "@/components/shop/ListingBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { seoToMetadata } from "@/lib/seoMetadata";
import type { SearchParams } from "@/lib/productSort";
import { getAllProductsGrid, getAllProductsHead } from "@/lib/queries/products";

export const generateMetadata = async () => seoToMetadata((await getAllProductsHead()).seo, { title: "Explore our products | Ark Animal Care" });

// call 1 (head: hero + tabs) paints the first screen; call 2 (grid, reads sort from the URL) streams in below it
export default async function OurProductsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { filters, seo } = await getAllProductsHead();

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

      <ListingBody basePath={"/our-products_en/"} filters={filters} searchParams={searchParams} load={getAllProductsGrid} showDisplay={false} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}
