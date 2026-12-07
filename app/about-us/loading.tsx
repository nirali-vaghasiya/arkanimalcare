// app/about-us/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

// mirrors hero + trust strip + story box so nothing jumps when data lands
export default function Loading() {
  return (
    <main role="status" aria-label="Loading about us page">
      <div className="mx-auto grid max-w-[1460px] gap-10 px-4 py-10 sm:px-6 md:grid-cols-2 md:items-center md:py-28 lg:px-8">
        <div className="space-y-5">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-40 rounded-full" />
          <Skeleton className="h-16 w-4/5" />
          <Skeleton className="h-16 w-3/5" />
          <Skeleton className="h-6 w-full max-w-md" />
          <div className="flex gap-3 pt-3">
            <Skeleton className="h-12 w-44 rounded-full" />
            <Skeleton className="h-12 w-36 rounded-full" />
          </div>
        </div>
        <Skeleton className="h-72 w-full rounded-[1.75rem] md:h-[26rem]" />
      </div>
      <div className="mx-auto grid max-w-[1460px] gap-5 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
      <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    </main>
  );
}
