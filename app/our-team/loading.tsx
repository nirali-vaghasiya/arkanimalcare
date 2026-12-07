// app/our-team/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main role="status" aria-label="Loading team">
      <section className="mx-auto max-w-[1460px] px-6 py-12">
        <Skeleton className="h-10 w-64" />
      </section>
      <section className="mx-auto grid max-w-[1460px] gap-5 px-6 pb-14 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-[380px] w-full rounded-2xl" />
        ))}
      </section>
    </main>
  );
}
