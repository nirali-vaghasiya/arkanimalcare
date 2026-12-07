// src/components/shop/ListingGrid.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import DynamicProductsGrid from "@/components/shop/DynamicProductsGrid";
import ProductPagination from "@/components/shop/ProductPagination";
import ProductsGridSkeleton from "@/components/shop/ProductsGridSkeleton";
import { paginate, parseListing, shuffle, type SearchParams, type SortChoice } from "@/lib/productSort";
import type { ListProduct } from "@/types/productListing";

interface ListingGridProps {
  basePath: string;
  searchParams: Promise<SearchParams>;
  load: (sort: SortChoice) => Promise<ListProduct[]>;
  showDisplay: boolean;
}

async function Grid({ basePath, searchParams, load, showDisplay }: ListingGridProps) {
  const view = parseListing(await searchParams);
  // Math.random needs an uncached request, otherwise Next flags it while prerendering
  if (view.sort.key === "rand") await connection();
  const products = await load(view.sort);
  const { items, page, pages } = paginate(shuffle(products, view.sort), showDisplay ? view : { ...view, count: products.length || 1, page: 1 });
  return (
    <>
      <DynamicProductsGrid products={items} />
      <ProductPagination basePath={basePath} view={view} page={page} pages={pages} />
    </>
  );
}

// second call: the grid streams in under the first screen
export default function ListingGrid(props: ListingGridProps) {
  return (
    <Suspense fallback={<ProductsGridSkeleton />}>
      <Grid {...props} />
    </Suspense>
  );
}
