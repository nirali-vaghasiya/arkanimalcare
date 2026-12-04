// app/[slug]/loading.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function PostLoading() {
  return (
    <main role="status" aria-label="Loading article" className="mx-auto max-w-[900px] px-6 py-14">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-5 h-6 w-40 rounded-full" />
      <Skeleton className="mt-4 h-10 w-full" />
      <Skeleton className="mt-2 h-10 w-2/3" />
      <Skeleton className="mt-6 h-[320px] w-full rounded-2xl" />
      <Skeleton className="mt-8 h-4 w-full" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-3 h-4 w-3/4" />
    </main>
  );
}
