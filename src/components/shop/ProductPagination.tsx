// src/components/shop/ProductPagination.tsx
import Link from "next/link";
import { listingHref, type ListingView } from "@/lib/productSort";

export default function ProductPagination({ basePath, view, page, pages }: { basePath: string; view: ListingView; page: number; pages: number }) {
  if (pages < 2) return null;
  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <Link
          key={n}
          href={listingHref(basePath, view, { page: n })}
          scroll={false}
          aria-current={n === page ? "page" : undefined}
          className={`flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-semibold transition-colors ${
            n === page ? "border-primary bg-primary text-white" : "border-border bg-white text-ink-dark hover:border-primary/40 hover:text-primary"
          }`}
        >
          {n}
        </Link>
      ))}
    </nav>
  );
}
