// app/terms-of-sale/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

// mirrors hero + sidebar/clause list so nothing jumps when data lands
export default function Loading() {
  return (
    <main role="status" aria-label="Loading terms of sale">
      <div className="mx-auto max-w-[1460px] space-y-4 px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-8 w-44 rounded-full" />
        <Skeleton className="h-14 w-72" />
      </div>
      <div className="mx-auto grid max-w-[1460px] gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-[280px_1fr] lg:gap-12 lg:px-8">
        <Skeleton className="hidden h-96 rounded-2xl lg:block" />
        <div className="space-y-4">
          <Skeleton className="h-28 rounded-2xl" />
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      </div>
    </main>
  );
}
