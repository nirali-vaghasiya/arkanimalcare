// app/product-category/[slug]/loading.tsx
import Skeleton from "@/components/ui/Skeleton";
import ProductsGridSkeleton from "@/components/shop/ProductsGridSkeleton";

export default function Loading() {
  return (
    <main>
      <section className="bg-warm px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1460px]">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-5 h-7 w-44 rounded-full" />
          <Skeleton className="mt-3 h-10 w-56" />
          <Skeleton className="mt-3 h-4 w-80" />
        </div>
      </section>
      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <div className="flex flex-wrap gap-2.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-24 rounded-full" />
          ))}
        </div>
        <div className="mt-8 md:mt-10">
          <ProductsGridSkeleton />
        </div>
      </section>
    </main>
  );
}
