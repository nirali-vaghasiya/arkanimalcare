// app/product-category/cattle/page.tsx
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import ProductsGrid from "@/components/shop/ProductsGrid";
import TeamCTA from "@/components/layout/TeamCTA";
import { cattleProducts } from "@/lib/data/products";

const WP = "https://arkanimalcare.getkgkrunch.com";

export default function CattleCategoryPage() {
  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel="Explore the range"
        eyebrow="Explore the range"
        heading=""
        highlight="Cattle"
        text="Find practical products for the animals you care for."
        heroImage={{ src: `${WP}/wp-content/uploads/2014/06/slides_cow_bgonly.jpg`, alt: "Cattle on Irish farmland" }}
      />

      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <CategoryFilterNav activeHref="/product-category/cattle/" />
        <div className="mt-8 md:mt-10">
          <ProductsGrid products={cattleProducts} />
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
