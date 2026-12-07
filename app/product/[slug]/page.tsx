// app/product/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seoToMetadata } from "@/lib/seoMetadata";
import JsonLd from "@/components/seo/JsonLd";
import { getProductPage } from "@/lib/queries/productPage";
import { getProductSlugs } from "@/lib/queries/staticParams";
import ProductDefaultPage from "@/components/product/ProductDefaultPage";
import ProductTemplatePage from "@/components/product/template/ProductTemplatePage";

// Pre-render at build so the first visit is served from cache
export const generateStaticParams = getProductSlugs;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return seoToMetadata((await getProductPage((await params).slug)).seo);
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // ONE cached GraphQL call: product + seo + template + related + documents
  const { product, related, documents, template, seo } = await getProductPage(slug);

  if (!product) notFound();
  return (
    <>
      <JsonLd seo={seo} />
      {template ? <ProductTemplatePage product={product} related={related} template={template} /> : <ProductDefaultPage product={product} related={related} documents={documents} />}
    </>
  );
}
