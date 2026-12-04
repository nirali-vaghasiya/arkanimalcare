// app/[slug]/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function PostLoading() {
  return (
    <main role="status" aria-label="Loading article">
      <section className="bg-warm px-6 pt-10 pb-20 md:pt-14 md:pb-28">
        <div className="mx-auto max-w-3xl">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="mt-5 h-6 w-40 rounded-full" />
          <Skeleton className="mt-4 h-10 w-full" />
          <Skeleton className="mt-2 h-10 w-2/3" />
          <Skeleton className="mt-4 h-4 w-56" />
        </div>
        <Skeleton className="relative mx-auto -mb-16 mt-8 h-[220px] w-full max-w-4xl rounded-2xl sm:h-[320px] md:h-[400px]" />
      </section>
      <div className="mx-auto max-w-3xl space-y-3 px-6 pt-10 pb-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </main>
  );
}
