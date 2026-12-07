// src/components/shop/DynamicProductsGrid.tsx
import ProductCard from "@/components/shop/ProductCard";
import type { ListProduct } from "@/types/productListing";

// same shared ProductCard as before, fed from the WPGraphQL listing query
export default function DynamicProductsGrid({ products }: { products: ListProduct[] }) {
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
          src={p.image?.sourceUrl ?? ""}
        />
      ))}
    </div>
  );
}
