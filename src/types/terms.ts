// src/types/terms.ts
export interface TermsAcf {
  heroBreadcrumbLabel: string | null;
  heroEyebrow: string | null;
  heroHeadingLine1: string | null;
  heroHeadingHighlight: string | null;
  introLabel: string | null;
  introTitle: string | null;
  clauses: { clauseLabel: string | null; clauseText: string | null }[] | null;
}
