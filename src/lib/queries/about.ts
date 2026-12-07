// src/lib/queries/about.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { AboutAcf } from "@/types/about";

const LINK = "{ url title target }";

const ABOUT_QUERY = `
  query AboutPage {
    page(id: "/about-us/", idType: URI) {
      aboutPageAcfHeadless {
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight heroText
        heroButton1 ${LINK}
        heroButton2 ${LINK}
        heroImage { node { sourceUrl altText } }
        heroBadgeYear heroBadgeLabel heroNoteTitle heroNoteText
        trustItems { trustTitle trustText trustIcon }
        whoEyebrow whoHeading whoText
        whoButton ${LINK}
      }
    }
  }
`;

// one call for the whole about page — all ACF fields of the About Us page
export async function getAboutAcf(): Promise<AboutAcf | null> {
  const data = await fetchGraphQL<{ page: { aboutPageAcfHeadless: AboutAcf | null } | null }>(ABOUT_QUERY);
  return data.page?.aboutPageAcfHeadless ?? null;
}
