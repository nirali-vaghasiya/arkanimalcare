// app/our-products_en/page.tsx
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import DynamicProductsGrid from "@/components/shop/DynamicProductsGrid";
import TeamCTA from "@/components/layout/TeamCTA";
import { getAllProducts, getFilterPills } from "@/lib/queries/products";

export default async function OurProductsPage() {
  const [products, filters] = await Promise.all([getAllProducts(), getFilterPills()]);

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
        <CategoryFilterNav filters={filters} activeHref="/our-products_en/" />
        <div className="mt-8 md:mt-10">
          <DynamicProductsGrid products={products} />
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
