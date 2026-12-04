// app/product/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getProductBySlug, getProductsByCategory } from "@/lib/queries/products";
import ProductDefaultPage from "@/components/product/ProductDefaultPage";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug); // 1 REST call, 1-day cache

  if (!product) notFound();

  const firstCategory = product.categories[0]?.slug;
  const category = firstCategory ? await getProductsByCategory(firstCategory) : null;

  return <ProductDefaultPage product={product} related={category?.products ?? []} />;
}
