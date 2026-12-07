// src/components/seo/JsonLd.tsx
import { schemaJson } from "@/lib/seoSchema";
import type { WPSeo } from "@/types/seo";

export default function JsonLd({ seo }: { seo: WPSeo | null }) {
  const json = schemaJson(seo);
  if (!json) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
