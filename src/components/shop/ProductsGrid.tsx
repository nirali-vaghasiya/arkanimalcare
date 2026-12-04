// src/components/shop/ProductsGrid.tsx
import ProductCard from "@/components/shop/ProductCard";
import type { ProductListItem } from "@/lib/data/products";

interface ProductsGridProps {
  products: ProductListItem[];
}

// renders the shared ProductCard (same one used on the homepage) in a listing grid
export default function ProductsGrid({ products }: ProductsGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard
          key={p.href}
          index={i}
          name={p.name}
          text="Practical support from the Ark range — find out more about this product."
          cta="Discover product"
          href={p.href}
          src={p.src}
        />
      ))}
    </div>
  );
}
