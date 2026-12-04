// src/components/product/ProductPageSkeleton.tsx
import Skeleton from "@/components/ui/Skeleton";

// mirrors ProductTemplateHero/ProductDefaultPage's wrapper so nothing shifts when real data lands
export default function ProductPageSkeleton() {
  return (
    <main role="status" aria-label="Loading product">
      <section className="mx-auto grid max-w-[1460px] gap-10 px-6 py-10 md:grid-cols-2 md:py-14">
        <Skeleton className="h-72 w-full rounded-2xl sm:h-96" />
        <div>
          <Skeleton className="h-9 w-2/3" />
          <Skeleton className="mt-3 h-4 w-40" />
          <Skeleton className="mt-5 h-20 w-full rounded-2xl" />
          <Skeleton className="mt-6 h-12 w-40 rounded-full" />
        </div>
      </section>
    </main>
  );
}
