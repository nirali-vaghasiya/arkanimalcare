// app/stockists/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function StockistsLoading() {
  return (
    <div role="status" aria-label="Loading stockists">
      <section className="bg-warm px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1460px]">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="mt-5 h-6 w-40 rounded-full" />
          <Skeleton className="mt-4 h-12 w-72" />
          <Skeleton className="mt-3 h-4 w-80 max-w-full" />
        </div>
      </section>
      <section className="mx-auto max-w-[1460px] space-y-6 px-6 py-10 md:py-14">
        <Skeleton className="h-24 w-full rounded-2xl" />
        <div className="grid gap-8 min-[900px]:grid-cols-[minmax(0,420px)_1fr]">
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-[360px] w-full rounded-2xl min-[900px]:h-[480px]" />
        </div>
      </section>
    </div>
  );
}
