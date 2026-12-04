// src/lib/queries/christmas.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { ChristmasAcf } from "@/types/christmas";

const CHRISTMAS_QUERY = `
  query ChristmasHoursPage {
    page(id: "/christmas-opening-hours/", idType: URI) {
      christmasHoursAcfHeadless {
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight
        noticeImage { node { sourceUrl altText mediaDetails { width height } } }
      }
    }
  }
`;

// one call for the whole christmas opening hours page
export async function getChristmasAcf(): Promise<ChristmasAcf | null> {
  const data = await fetchGraphQL<{ page: { christmasHoursAcfHeadless: ChristmasAcf | null } | null }>(CHRISTMAS_QUERY);
  return data.page?.christmasHoursAcfHeadless ?? null;
}
