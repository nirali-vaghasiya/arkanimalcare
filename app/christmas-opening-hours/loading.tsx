// app/christmas-opening-hours/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

// mirrors hero + square notice image so nothing jumps when data lands
export default function Loading() {
  return (
    <main role="status" aria-label="Loading christmas opening hours">
      <div className="mx-auto max-w-[1460px] space-y-4 px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-40 rounded-full" />
        <Skeleton className="h-14 w-80" />
      </div>
      <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="mx-auto aspect-square w-full max-w-2xl rounded-2xl" />
      </div>
    </main>
  );
}
