// app/privacy-policy/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

// mirrors hero + sidebar/content grid so nothing jumps when data lands
export default function Loading() {
  return (
    <main role="status" aria-label="Loading privacy policy">
      <div className="mx-auto max-w-[1460px] space-y-4 px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-40 rounded-full" />
        <Skeleton className="h-14 w-72" />
        <Skeleton className="h-6 w-full max-w-xl" />
      </div>
      <div className="mx-auto grid max-w-[1460px] gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-[280px_1fr] lg:gap-12 lg:px-8">
        <Skeleton className="hidden h-72 rounded-2xl lg:block" />
        <div className="space-y-8">
          <Skeleton className="h-40 rounded-2xl" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-8 w-3/5" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-11/12" />
              <Skeleton className="h-5 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
