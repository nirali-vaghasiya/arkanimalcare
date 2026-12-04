// src/lib/queries/home.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { HomeAcf } from "@/types/home";

const LINK = "{ url title target }";

const HOME_QUERY = `
  query HomePage {
    page(id: "/", idType: URI) {
      homePageAcfHeadless {
        heroEyebrow heroHeadingLine1 heroHeadingHighlight heroText
        heroButton1 ${LINK}
        heroButton2 ${LINK}
        heroImage { node { sourceUrl altText } }
        heroBadgeYear heroBadgeLabel heroNoteTitle heroNoteText
        heroStats { statValue statLabel }
        trustItems { trustTitle trustText trustIcon }
        rangeEyebrow rangeHeading rangeLink ${LINK}
        rangeCategory { nodes { ... on ProductCategory { name slug uri image { sourceUrl altText } } } }
        featuredProduct { nodes { ... on Product { name slug uri shortDescription image { sourceUrl altText } } } }
        featuredEyebrow featuredHeading featuredLinkLabel ${LINK}
        storiesEyebrow storiesHeading storiesText storiesLink ${LINK}
        storiesQuotes { quoteText quoteAuthor quoteProduct }
        keepInTouchIcon keepInTouchTitle keepInTouchDescription keepInTouchLink ${LINK}
      }
    }
  }
`;

// one call for the whole home page — all ACF fields of the Home page
export async function getHomeAcf(): Promise<HomeAcf | null> {
  const data = await fetchGraphQL<{ page: { homePageAcfHeadless: HomeAcf | null } | null }>(HOME_QUERY);
  return data.page?.homePageAcfHeadless ?? null;
}
