// app/stockists/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import SlpLocator from "@/components/slp/SlpLocator";
import TeamCTA from "@/components/layout/TeamCTA";
import { getSlpSettings, getWpPage } from "@/lib/slp";

const fallback: Metadata = { title: "Our Stockists | Ark Animal Care" };

export const generateMetadata = () => pageSeo("/stockists/", fallback);

export default async function StockistsPage() {
  const [settings, page] = await Promise.all([getSlpSettings(), getWpPage("stockists")]);

  return (
    <>
      <PageJsonLd uri="/stockists/" />
      <ProductsPageHero
        breadcrumbLabel="Our stockists"
        eyebrow="Our stockists"
        heading="Find Ark"
        highlight="near you."
        text="Explore our stockists and local contacts."
      />

      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        {settings ? (
          <SlpLocator settings={settings} />
        ) : (
          <p role="alert">The stockist search is unavailable right now. Please try again shortly.</p>
        )}
      </section>

      {page?.content && (
        <section className="mx-auto max-w-[1460px] px-6 pb-10 md:pb-14">
          {/* Local contacts typed into the WP page; inline Calibri styles from WP are reset to the site font */}
          <div
            className="text-sm text-ink [&_a]:text-primary [&_p]:mb-3 [&_strong]:text-ink-dark [&_span]:![font-family:inherit]"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </section>
      )}

      <TeamCTA />
    </>
  );
}
