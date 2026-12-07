// src/components/seo/PageJsonLd.tsx
import JsonLd from "@/components/seo/JsonLd";
import { getSeo } from "@/lib/queries/seo";

// Thin wrapper for static pages: same cached call generateMetadata already made, so no extra WP request
export default async function PageJsonLd({ uri }: { uri: string }) {
  return <JsonLd seo={await getSeo("page", uri)} />;
}
