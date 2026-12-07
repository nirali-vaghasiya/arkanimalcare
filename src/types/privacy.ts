// src/types/privacy.ts
export interface PrivacyAcf {
  heroBreadcrumbLabel: string | null;
  heroEyebrow: string | null;
  heroHeadingLine1: string | null;
  heroHeadingHighlight: string | null;
  heroText: string | null;
  companyLabel: string | null;
  companyName: string | null;
  companyAddress: string | null;
  companyIntroText: string | null;
  policySections: { sectionTitle: string; sectionContent: string | null }[] | null;
}
