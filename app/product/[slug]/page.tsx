// app/product/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getProductPage } from "@/lib/queries/products";
import { getProductTemplate } from "@/lib/queries/productTemplate";
import ProductDefaultPage from "@/components/product/ProductDefaultPage";
import ProductTemplatePage from "@/components/product/template/ProductTemplatePage";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // two independent cached calls, run in parallel: REST product + GraphQL template fields
  const [{ product, related, documents }, template] = await Promise.all([getProductPage(slug), getProductTemplate(slug)]);

  if (!product) notFound();
  if (template) return <ProductTemplatePage product={product} related={related} template={template} />;
  return <ProductDefaultPage product={product} related={related} documents={documents} />;
}
