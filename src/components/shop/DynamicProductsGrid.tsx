// src/components/shop/DynamicProductsGrid.tsx
import ProductCard from "@/components/shop/ProductCard";
import type { WCProduct } from "@/types/product";

// same shared ProductCard as before, fed from a live WooCommerce Store API response instead of a static array
export default function DynamicProductsGrid({ products }: { products: WCProduct[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p, i) => (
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
  );
}
