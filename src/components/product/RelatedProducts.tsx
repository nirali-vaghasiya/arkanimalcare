// src/components/product/RelatedProducts.tsx
import ProductCard from "@/components/shop/ProductCard";
import type { WCProduct } from "@/types/product";

interface RelatedProductsProps {
  currentSlug: string;
  items: WCProduct[];
}

// small image+name cards from the same category — same REST call's product list, filtered client-side
export default function RelatedProducts({ currentSlug, items }: RelatedProductsProps) {
  const related = items.filter((p) => p.slug !== currentSlug).slice(0, 4);
  if (related.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1460px] px-6 pb-10 pt-4 md:pb-14">
      <h2 className="text-xl font-semibold text-ink-dark">Related products</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((p, i) => (
          <ProductCard
            key={p.slug}
            index={i}
            name={p.name}
            text="Practical support from the Ark range — find out more about this product."
            cta="Discover product"
            href={`/product/${p.slug}/`}
            src={p.images[0]?.src ?? ""}
          />
        ))}
      </div>
    </section>
  );
}
