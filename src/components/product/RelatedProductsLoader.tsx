// src/components/product/RelatedProductsLoader.tsx
import { Suspense } from "react";
import RelatedProducts from "@/components/product/RelatedProducts";
import RelatedProductsSkeleton from "@/components/product/RelatedProductsSkeleton";
import { getRelatedProducts } from "@/lib/queries/relatedProducts";

async function Related({ slug }: { slug: string }) {
  // a failed fetch must not break the product page; this list is optional
  const items = await getRelatedProducts(slug).catch(() => []);
  return <RelatedProducts currentSlug={slug} items={items} />;
}

// below-the-fold list streams in on its own, so the product's first screen shows without waiting for it
export default function RelatedProductsLoader({ slug }: { slug: string }) {
  return (
    <Suspense fallback={<RelatedProductsSkeleton />}>
      <Related slug={slug} />
    </Suspense>
  );
}
