// src/types/about.ts
import type { WPLink } from "@/types/home";

export interface AboutAcf {
  heroBreadcrumbLabel: string | null;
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
  trustItems: { trustTitle: string; trustText: string; trustIcon: string | null }[] | null;
  whoEyebrow: string | null;
  whoHeading: string | null;
  whoText: string | null;
  whoButton: WPLink | null;
}
