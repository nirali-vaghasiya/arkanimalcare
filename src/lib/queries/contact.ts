// src/lib/queries/contact.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { ContactAcf } from "@/types/contact";

const CONTACT_QUERY = `
  query ContactPage {
    page(id: "/contact-us/", idType: URI) {
      contactPageAcfHeadless {
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight
        enquiryHeading companyName address phoneIreland phoneUk companyRegNumber contactEmail
        mapEmbedUrl mapLink
      }
    }
  }
`;

export async function getContactAcf(): Promise<ContactAcf | null> {
  const data = await fetchGraphQL<{ page: { contactPageAcfHeadless: ContactAcf | null } | null }>(CONTACT_QUERY);
  return data.page?.contactPageAcfHeadless ?? null;
}
