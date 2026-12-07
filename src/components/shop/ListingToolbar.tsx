// src/components/shop/ListingToolbar.tsx
import { Suspense } from "react";
import ProductSortBar from "@/components/shop/ProductSortBar";
import Skeleton from "@/components/ui/Skeleton";
import { parseListing, type SearchParams } from "@/lib/productSort";

async function Bar({ basePath, searchParams, showDisplay }: { basePath: string; searchParams: Promise<SearchParams>; showDisplay: boolean }) {
  return <ProductSortBar basePath={basePath} view={parseListing(await searchParams)} showDisplay={showDisplay} />;
}

// reads the URL only, so the hero + tabs above it do not wait for searchParams
export default function ListingToolbar(props: { basePath: string; searchParams: Promise<SearchParams>; showDisplay: boolean }) {
  return (
    <Suspense fallback={<div className="flex gap-2" role="status" aria-label="Loading sort options"><Skeleton className="h-10 w-44 rounded-full" />{props.showDisplay && <Skeleton className="h-10 w-40 rounded-full" />}</div>}>
      <Bar {...props} />
    </Suspense>
  );
}
