// src/lib/queries/team.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { TeamAcf } from "@/types/team";

const TEAM_QUERY = `
  query OurTeamPage {
    page(id: "/our-team/", idType: URI) {
      ourTeamAcfHeadless {
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight heroHeadingDescription
        teamMembers {
          memberName memberRole memberIntro memberMore
          memberPhoto { node { sourceUrl altText } }
        }
      }
    }
  }
`;

export async function getTeamAcf(): Promise<TeamAcf | null> {
  const data = await fetchGraphQL<{ page: { ourTeamAcfHeadless: TeamAcf | null } | null }>(TEAM_QUERY);
  return data.page?.ourTeamAcfHeadless ?? null;
}
