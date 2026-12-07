// src/components/shop/ProductSortBar.tsx
import Link from "next/link";
import ToolbarMenu from "@/components/shop/ToolbarMenu";
import { COUNT_OPTIONS, SORT_OPTIONS, hasDirection, listingHref, type ListingView } from "@/lib/productSort";

// "Sort by" + "Display N products per page", same URL params as WordPress; plain links so the page stays server-rendered
export default function ProductSortBar({ basePath, view, showDisplay = true }: { basePath: string; view: ListingView; showDisplay?: boolean }) {
  const { sort, count } = view;
  const flip = sort.dir === "asc" ? "desc" : "asc";
  const label = sort.dir === "asc" ? "Click to order products descending" : "Click to order products ascending";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <ToolbarMenu
        prefix="Sort by"
        current={SORT_OPTIONS.find((o) => o.key === sort.key)?.label ?? "Default"}
        items={SORT_OPTIONS.map((o) => ({ label: o.label, href: listingHref(basePath, view, { order: o.key }), active: o.key === sort.key }))}
      />
      {hasDirection(sort.key) && (
        <Link
          href={listingHref(basePath, view, { dir: flip })}
          rel="nofollow"
          scroll={false}
          aria-label={label}
          title={label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-muted transition-colors hover:border-primary/40 hover:text-primary"
        >
          <svg aria-hidden viewBox="0 0 12 12" className={`h-3.5 w-3.5 ${sort.dir === "desc" ? "rotate-180" : ""}`}>
            <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      )}
      {showDisplay && (
        <ToolbarMenu
          prefix="Display"
          current={`${count} Products per page`}
          items={COUNT_OPTIONS.map((n) => ({ label: `${n} Products per page`, href: listingHref(basePath, view, { count: n }), active: n === count }))}
        />
      )}
    </div>
  );
}
