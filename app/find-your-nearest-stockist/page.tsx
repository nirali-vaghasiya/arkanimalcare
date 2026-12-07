// app/find-your-nearest-stockist/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import StockistLocator from "@/components/stockist/StockistLocator";
import TeamCTA from "@/components/layout/TeamCTA";
import { getStockistSettings } from "@/lib/stockists";

const fallback: Metadata = { title: "Find Your Nearest Stockist | Ark Animal Care" };

export const generateMetadata = () => pageSeo("/find-your-nearest-stockist/", fallback);

export default async function StockistPage() {
  const settings = await getStockistSettings();

  return (
    <>
      <PageJsonLd uri="/find-your-nearest-stockist/" />
      <ProductsPageHero
        breadcrumbLabel="Find a stockist"
        eyebrow="Stockists across Ireland"
        heading="Find your"
        highlight="nearest stockist."
        text="Find an Ark Animal Care stockist near you, anywhere in Ireland."
      />
      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        {settings ? (
          <StockistLocator settings={settings} />
        ) : (
          <p role="alert">The stockist finder is unavailable right now. Please try again shortly.</p>
        )}
      </section>
      <TeamCTA />
    </>
  );
}
