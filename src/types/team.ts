// src/types/team.ts
export interface TeamMember {
  memberName: string | null;
  memberRole: string | null;
  memberPhoto: { node: { sourceUrl: string; altText: string | null } } | null;
  memberIntro: string | null;
  memberMore: string | null;
}

export interface TeamAcf {
  heroBreadcrumbLabel: string | null;
  heroEyebrow: string | null;
  heroHeadingLine1: string | null;
  heroHeadingHighlight: string | null;
  heroHeadingDescription: string | null;
  teamMembers: TeamMember[] | null;
}
