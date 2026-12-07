// src/types/christmas.ts
export interface ChristmasAcf {
  heroBreadcrumbLabel: string | null;
  heroEyebrow: string | null;
  heroHeadingLine1: string | null;
  heroHeadingHighlight: string | null;
  noticeImage: { node: { sourceUrl: string; altText: string | null; mediaDetails: { width: number; height: number } | null } } | null;
}
