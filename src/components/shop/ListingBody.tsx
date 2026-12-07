// src/components/shop/ListingBody.tsx
import { connection } from "next/server";
import CategoryFilterNav from "@/components/shop/CategoryFilterNav";
import CategoryBanner from "@/components/shop/CategoryBanner";
import ProductSortBar from "@/components/shop/ProductSortBar";
import ProductPagination from "@/components/shop/ProductPagination";
import DynamicProductsGrid from "@/components/shop/DynamicProductsGrid";
import { paginate, shuffle, type ListingView } from "@/lib/productSort";
import type { FilterPill, ListProduct } from "@/types/productListing";

interface ListingBodyProps {
  basePath: string;
  filters: FilterPill[];
  view: ListingView;
  products: ListProduct[];
  /** All-products page has no per-page choice: everything shows on one page */
  showDisplay?: boolean;
  banner?: { sourceUrl: string; altText: string | null } | null;
}

// order: tabs, category picture, sort + display, grid, pagination — same as the WordPress listing
export default async function ListingBody({ basePath, filters, view, products, banner, showDisplay = true }: ListingBodyProps) {
  // Math.random needs an uncached request, otherwise Next flags it while prerendering
  if (view.sort.key === "rand") await connection();
  const { items, page, pages } = paginate(shuffle(products, view.sort), showDisplay ? view : { ...view, count: products.length || 1, page: 1 });
  const toolbar = <ProductSortBar basePath={basePath} view={view} showDisplay={showDisplay} />;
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
        <DynamicProductsGrid products={items} />
      </div>
      <ProductPagination basePath={basePath} view={view} page={page} pages={pages} />
    </section>
  );
}
