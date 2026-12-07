// src/components/shop/ListingBody.tsx
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import CategoryBanner from "@/components/shop/CategoryBanner";
import ListingToolbar from "@/components/shop/ListingToolbar";
import ListingGrid from "@/components/shop/ListingGrid";
import type { SearchParams, SortChoice } from "@/lib/productSort";
import type { FilterPill, ListProduct } from "@/types/productListing";

interface ListingBodyProps {
  basePath: string;
  filters: FilterPill[];
  searchParams: Promise<SearchParams>;
  /** fetches the grid for the chosen sort (cached query) */
  load: (sort: SortChoice) => Promise<ListProduct[]>;
  /** All-products page has no per-page choice: everything shows on one page */
  showDisplay?: boolean;
  banner?: { sourceUrl: string; altText: string | null } | null;
}

// order: tabs, category picture, sort + display, grid, pagination — same as the WordPress listing
export default function ListingBody({ basePath, filters, searchParams, load, banner, showDisplay = true }: ListingBodyProps) {
  const toolbar = <ListingToolbar basePath={basePath} searchParams={searchParams} showDisplay={showDisplay} />;
  return (
    <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
      {banner ? (
        <>
          <CategoryFilterNav filters={filters} activeHref={basePath} />
          <CategoryBanner image={banner} />
          <div className="mt-6">{toolbar}</div>
        </>
      ) : (
        // no picture: sort sits on the same row as the tabs, like the original design
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <CategoryFilterNav filters={filters} activeHref={basePath} />
          {toolbar}
        </div>
      )}
      <div className="mt-6 md:mt-8">
        <ListingGrid basePath={basePath} searchParams={searchParams} load={load} showDisplay={showDisplay} />
      </div>
    </section>
  );
}
