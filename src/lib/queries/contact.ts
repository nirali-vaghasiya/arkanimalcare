// src/lib/queries/contact.ts
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchAcfPage } from "@/lib/queries/acfPage";
import { pageTags } from "@/lib/cacheTags";
import type { ContactAcf } from "@/types/contact";

const FIELDS = `
        heroBreadcrumbLabel heroEyebrow heroHeadingLine1 heroHeadingHighlight
        enquiryHeading companyName address phoneIreland phoneUk companyRegNumber contactEmail
        mapEmbedUrl mapLink
      `;

async function load() {
  "use cache";
  cacheTag(...pageTags("contact-us"));
  cacheLife("weeks");

  return fetchAcfPage<ContactAcf>("/contact-us/", "contactPageAcfHeadless", FIELDS);
}

// cache() = metadata + page body in one render share this result; one WP call carries ACF + seo
export const getContactPage = cache(load);
