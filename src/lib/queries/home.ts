// src/lib/queries/home.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { HomeAcf } from "@/types/home";

const LINK = "{ url title target }";

const FIELDS = `
        heroEyebrow heroHeadingLine1 heroHeadingHighlight heroText
        heroButton1 ${LINK}
        heroButton2 ${LINK}
        heroImage { node { sourceUrl altText } }
        heroBadgeYear heroBadgeLabel heroNoteTitle heroNoteText
        heroStats { statValue statLabel }
        trustItems { trustTitle trustText trustIcon }
        rangeEyebrow rangeHeading rangeLink ${LINK}
        rangeCategory { nodes { ... on ProductCategory { name slug uri image { sourceUrl altText } } } }
        featuredProduct { nodes { ... on Product { name slug uri shortDescription image { sourceUrl altText } } } }
        featuredEyebrow featuredHeading featuredLinkLabel ${LINK}
        storiesEyebrow storiesHeading storiesText storiesLink ${LINK}
        storiesQuotes { quoteText quoteAuthor quoteProduct }
        keepInTouchIcon keepInTouchTitle keepInTouchDescription keepInTouchLink ${LINK}
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("home"));
  cacheLife("weeks");

  return fetchAcfPage<HomeAcf>("/", "homePageAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getHomePage = cache(load);
