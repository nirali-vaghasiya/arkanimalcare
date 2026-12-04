// app/brand/bolus-range/page.tsx
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import ProductsGrid from "@/components/shop/ProductsGrid";
import TeamCTA from "@/components/layout/TeamCTA";
import { bolusProducts } from "@/lib/data/products";

export default function BolusRangePage() {
  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel="Explore the range"
        eyebrow="Explore the range"
        heading="Bolus"
        highlight="Range"
        text="Find practical products for the animals you care for."
      />

      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <CategoryFilterNav activeHref="/brand/bolus-range/" />
        <div className="mt-8 md:mt-10">
          <ProductsGrid products={bolusProducts} />
        </div>
      </section>

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or where to find it? We're here to help."
      />
    </main>
  );
}
