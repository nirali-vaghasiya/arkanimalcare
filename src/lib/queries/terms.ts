// src/lib/queries/terms.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { TermsAcf } from "@/types/terms";

const TERMS_QUERY = `
  query TermsOfSalePage {
    page(id: "/terms-of-sale/", idType: URI) {
      termsOfSaleAcfHeadless {
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight
        introLabel introTitle
        clauses { clauseLabel clauseText }
      }
    }
  }
`;

// one call for the whole terms of sale page
export async function getTermsAcf(): Promise<TermsAcf | null> {
  const data = await fetchGraphQL<{ page: { termsOfSaleAcfHeadless: TermsAcf | null } | null }>(TERMS_QUERY);
  return data.page?.termsOfSaleAcfHeadless ?? null;
}
