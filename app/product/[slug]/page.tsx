// app/product/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoMetadata } from "@/lib/seoMetadata";
import { getSeo } from "@/lib/queries/seo";
import JsonLd from "@/components/seo/JsonLd";
import { getProductPage } from "@/lib/queries/products";
import { getProductTemplate } from "@/lib/queries/productTemplate";
import ProductDefaultPage from "@/components/product/ProductDefaultPage";
import ProductTemplatePage from "@/components/product/template/ProductTemplatePage";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return getSeoMetadata("product", (await params).slug);
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // two independent cached calls, run in parallel: REST product + GraphQL template fields
  const [{ product, related, documents }, template, seo] = await Promise.all([getProductPage(slug), getProductTemplate(slug), getSeo("product", slug)]);

  if (!product) notFound();
  return (
    <>
      <JsonLd seo={seo} />
      {template ? <ProductTemplatePage product={product} related={related} template={template} /> : <ProductDefaultPage product={product} related={related} documents={documents} />}
    </>
  );
}
