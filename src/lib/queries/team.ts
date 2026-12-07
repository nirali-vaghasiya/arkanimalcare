// src/lib/queries/team.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { TeamAcf } from "@/types/team";

const FIELDS = `
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight heroHeadingDescription
        teamMembers {
          memberName memberRole memberIntro memberMore
          memberPhoto { node { sourceUrl altText } }
        }
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("our-team"));
  cacheLife("weeks");

  return fetchAcfPage<TeamAcf>("/our-team/", "ourTeamAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getTeamPage = cache(load);
