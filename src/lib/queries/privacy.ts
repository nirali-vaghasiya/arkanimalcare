// src/lib/queries/privacy.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { PrivacyAcf } from "@/types/privacy";

const FIELDS = `
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight heroText
        companyLabel companyName companyAddress companyIntroText
        policySections { sectionTitle sectionContent }
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("privacy-policy"));
  cacheLife("weeks");

  return fetchAcfPage<PrivacyAcf>("/privacy-policy/", "privacyPolicyAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getPrivacyPage = cache(load);
