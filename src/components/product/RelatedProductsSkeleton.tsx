// src/components/product/RelatedProductsSkeleton.tsx
import Skeleton from "@/components/ui/Skeleton";

// same wrapper + grid as RelatedProducts so nothing shifts when the cards land
export default function RelatedProductsSkeleton() {
  return (
    <section className="mx-auto max-w-[1460px] px-6 pb-10 pt-4 md:pb-14" role="status" aria-label="Loading related products">
      <Skeleton className="h-6 w-44" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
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
    </section>
  );
}
