// src/lib/queries/christmas.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { ChristmasAcf } from "@/types/christmas";

const FIELDS = `
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight
        noticeImage { node { sourceUrl altText mediaDetails { width height } } }
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("christmas-opening-hours"));
  cacheLife("weeks");

  return fetchAcfPage<ChristmasAcf>("/christmas-opening-hours/", "christmasHoursAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getChristmasPage = cache(load);
