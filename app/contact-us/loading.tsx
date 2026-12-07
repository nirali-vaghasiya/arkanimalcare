// app/contact-us/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main role="status" aria-label="Loading contact page">
      <div className="mx-auto max-w-[1460px] space-y-5 px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-44 rounded-full" />
        <Skeleton className="h-14 w-3/5" />
      </div>
      <div className="mx-auto grid max-w-[1460px] gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <div className="grid gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-[28rem] rounded-2xl" />
      </div>
      <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 lg:px-8">
        <Skeleton className="h-[320px] w-full rounded-2xl" />
      </div>
    </main>
  );
}
