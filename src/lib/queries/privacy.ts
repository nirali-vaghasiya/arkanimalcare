// src/lib/queries/privacy.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { PrivacyAcf } from "@/types/privacy";

const PRIVACY_QUERY = `
  query PrivacyPolicyPage {
    page(id: "/privacy-policy/", idType: URI) {
      privacyPolicyAcfHeadless {
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight heroText
        companyLabel companyName companyAddress companyIntroText
        policySections { sectionTitle sectionContent }
      }
    }
  }
`;

// one call for the whole privacy policy page
export async function getPrivacyAcf(): Promise<PrivacyAcf | null> {
  const data = await fetchGraphQL<{ page: { privacyPolicyAcfHeadless: PrivacyAcf | null } | null }>(PRIVACY_QUERY);
  return data.page?.privacyPolicyAcfHeadless ?? null;
}
