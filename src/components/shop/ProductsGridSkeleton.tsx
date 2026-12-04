// src/components/shop/ProductsGridSkeleton.tsx
import Skeleton from "@/components/ui/Skeleton";

// mirrors DynamicProductsGrid's layout (image + title + text card) so nothing shifts on load
export default function ProductsGridSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" role="status" aria-label="Loading products">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <Skeleton className="h-56 w-full rounded-none" />
          <div className="p-5">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
