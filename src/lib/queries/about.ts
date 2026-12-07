// src/lib/queries/about.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { AboutAcf } from "@/types/about";

const LINK = "{ url title target }";

const FIELDS = `
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight heroText
        heroButton1 ${LINK}
        heroButton2 ${LINK}
        heroImage { node { sourceUrl altText } }
        heroBadgeYear heroBadgeLabel heroNoteTitle heroNoteText
        trustItems { trustTitle trustText trustIcon }
        whoEyebrow whoHeading whoText
        whoButton ${LINK}
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("about-us"));
  cacheLife("weeks");

  return fetchAcfPage<AboutAcf>("/about-us/", "aboutPageAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getAboutPage = cache(load);
