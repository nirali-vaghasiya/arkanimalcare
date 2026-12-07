// src/lib/queries/acfPage.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import { SEO_FIELDS } from "@/lib/queries/seo";
import type { WPSeo } from "@/types/seo";

export interface AcfPage<T> {
  acf: T | null;
  seo: WPSeo | null;
}

// ONE GraphQL call = the page's ACF fields + its Yoast seo, so a page never needs a second request for metadata/JSON-LD
// uri, field and fields are fixed strings from our own query files, never user input
export async function fetchAcfPage<T>(uri: string, field: string, fields: string): Promise<AcfPage<T>> {
  const query = `query AcfPage { page(id: "${uri}", idType: URI) { ${SEO_FIELDS} ${field} { ${fields} } } }`;
  const data = await fetchGraphQL<{ page: ({ seo: WPSeo | null } & Record<string, unknown>) | null }>(query);
  return { acf: (data.page?.[field] as T | null | undefined) ?? null, seo: data.page?.seo ?? null };
}
