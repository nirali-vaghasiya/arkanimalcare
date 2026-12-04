// app/product/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getProductPage } from "@/lib/queries/products";
import ProductDefaultPage from "@/components/product/ProductDefaultPage";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { product, related } = await getProductPage(slug); // 1 cached call

  if (!product) notFound();

  return <ProductDefaultPage product={product} related={related} />;
}
