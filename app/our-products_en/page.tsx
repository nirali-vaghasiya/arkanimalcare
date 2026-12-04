// app/our-products_en/page.tsx
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import ProductsGrid from "@/components/shop/ProductsGrid";
import TeamCTA from "@/components/layout/TeamCTA";
import { allProducts } from "@/lib/data/products";

export default function OurProductsPage() {
  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel="Explore our products"
        eyebrow="Explore our products"
        heading="Care for every part of the"
        highlight="farm."
        text="Discover our range of nutrition, animal health and farm hygiene products."
      />

      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <CategoryFilterNav activeHref="/our-products_en/" />
        <div className="mt-8 md:mt-10">
          <ProductsGrid products={allProducts} />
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
