// src/types/home.ts
export interface WPLink {
  url: string;
  title: string;
  target: string | null;
}

export interface WPImage {
  sourceUrl: string;
  altText: string | null;
}

export interface HomeAcf {
  heroEyebrow: string | null;
  heroHeadingLine1: string | null;
  heroHeadingHighlight: string | null;
  heroText: string | null;
  heroButton1: WPLink | null;
  heroButton2: WPLink | null;
  heroImage: { node: { sourceUrl: string; altText: string | null } } | null;
  heroBadgeYear: string | null;
  heroBadgeLabel: string | null;
  heroNoteTitle: string | null;
  heroNoteText: string | null;
  heroStats: { statValue: string; statLabel: string }[] | null;
  trustItems: { trustTitle: string; trustText: string; trustIcon: string | null }[] | null;
  rangeEyebrow: string | null;
  rangeHeading: string | null;
  rangeLink: WPLink | null;
  rangeCategory: { nodes: { name: string; slug: string; uri: string; image: WPImage | null }[] } | null;
  featuredProduct: { nodes: { name: string; slug: string; uri: string; shortDescription: string | null; image: WPImage | null }[] } | null;
  featuredEyebrow: string | null;
  featuredHeading: string | null;
  featuredLinkLabel: WPLink | null;
  storiesEyebrow: string | null;
  storiesHeading: string | null;
  storiesText: string | null;
  storiesLink: WPLink | null;
  storiesQuotes: { quoteText: string; quoteAuthor: string; quoteProduct: string | null }[] | null;
  keepInTouchIcon: string | null;
  keepInTouchTitle: string | null;
  keepInTouchDescription: string | null;
  keepInTouchLink: WPLink | null;
}
