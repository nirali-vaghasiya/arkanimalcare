// app/brand/[slug]/page.tsx
import { notFound } from "next/navigation";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import DynamicProductsGrid from "@/components/shop/DynamicProductsGrid";
import TeamCTA from "@/components/layout/TeamCTA";
import { getProductsByBrand, getFilterPills } from "@/lib/queries/products";

export default async function ProductBrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [brand, filters] = await Promise.all([getProductsByBrand(slug), getFilterPills()]);

  if (!brand) notFound();

  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel={brand.name}
        eyebrow="Explore the range"
        heading=""
        highlight={brand.name}
        text="Find practical products for the animals you care for."
      />

      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <CategoryFilterNav filters={filters} activeHref={`/brand/${brand.slug}/`} />
        <div className="mt-8 md:mt-10">
          <DynamicProductsGrid products={brand.products} />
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
