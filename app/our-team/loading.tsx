// app/our-team/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main role="status" aria-label="Loading our team page">
      <div className="mx-auto max-w-[1460px] space-y-5 px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-44 rounded-full" />
        <Skeleton className="h-14 w-2/5" />
      </div>
      <div className="mx-auto grid max-w-[1460px] gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-[28rem] rounded-2xl" />
        ))}
      </div>
    </main>
  );
}
