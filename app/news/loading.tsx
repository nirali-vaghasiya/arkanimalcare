// app/news/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function NewsLoading() {
  return (
    <main role="status" aria-label="Loading news">
      <div className="bg-warm px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1460px]">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-5 h-6 w-48 rounded-full" />
          <Skeleton className="mt-4 h-10 w-80" />
          <Skeleton className="mt-2 h-10 w-64" />
        </div>
      </div>
      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <Skeleton className="h-[280px] w-full rounded-none" />
              <div className="p-5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="mt-3 h-5 w-full" />
                <Skeleton className="mt-2 h-5 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
