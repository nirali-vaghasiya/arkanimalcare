// app/find-your-nearest-stockist/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function StockistLoading() {
  return (
    <div role="status" aria-label="Loading stockist finder">
      <section className="bg-warm px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1460px]">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="mt-5 h-6 w-48 rounded-full" />
          <Skeleton className="mt-4 h-12 w-72" />
          <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        </div>
      </section>
      <section className="mx-auto grid max-w-[1460px] gap-8 px-6 py-10 md:py-14 lg:grid-cols-[minmax(0,480px)_1fr]">
        <div className="space-y-4">
          <Skeleton className="h-12 w-full rounded-full" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-36 w-full rounded-2xl" />
          <Skeleton className="h-36 w-full rounded-2xl" />
        </div>
        <Skeleton className="h-[360px] w-full rounded-2xl lg:h-[420px]" />
      </section>
    </div>
  );
}
