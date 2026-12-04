// app/find-your-nearest-stockist/page.tsx
import type { Metadata } from "next";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import StockistLocator from "@/components/stockist/StockistLocator";
import TeamCTA from "@/components/layout/TeamCTA";
import { getStockistSettings } from "@/lib/stockists";

export const metadata: Metadata = { title: "Find Your Nearest Stockist | Ark Animal Care" };

export default async function StockistPage() {
  const settings = await getStockistSettings();

  return (
    <>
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
