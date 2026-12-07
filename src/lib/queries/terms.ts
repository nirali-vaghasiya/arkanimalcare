// src/lib/queries/terms.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { TermsAcf } from "@/types/terms";

const FIELDS = `
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight
        introLabel introTitle
        clauses { clauseLabel clauseText }
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("terms-of-sale"));
  cacheLife("weeks");

  return fetchAcfPage<TermsAcf>("/terms-of-sale/", "termsOfSaleAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getTermsPage = cache(load);
