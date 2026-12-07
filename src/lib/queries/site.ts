// src/lib/queries/site.ts
// ONE GraphQL call for everything global (header, footer, TeamCTA, menu).
// React cache() = layout + TeamCTA (+ any page) share the same result inside one render, so WP is hit once.
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { fetchGraphQL } from "@/lib/graphql-client";
import { siteTags, stockistTags, cookieTags, bannerTags } from "@/lib/cacheTags";
import type { StockistSettings } from "@/types/stockist";
import type { CookieSettingsRaw } from "@/types/cookie";
import type { BannerData } from "@/lib/queries/banner";
import type { FooterAcfRaw } from "@/types/footer";
import type { HeaderAcfRaw, MenuItemRaw } from "@/types/header";
import type { TeamCtaAcf } from "@/types/teamCta";

const LINK = "{ url title target }";

// header + footer share this menu (the only WP menu); the ACF menu-id fields are not exposed in GraphQL
const MENU_SLUG = "main-menu";

// arkGlobals = JSON string from the ark-headless plugin (stockist + cookie + banner settings) so the layout needs no extra requests
const siteQuery = (withGlobals: boolean) => `
  query SiteGlobals {
    ${withGlobals ? "arkGlobals" : ""}
    headerFooterAcfHeadless {
      headerAcfHeadless {
        headerLogo { node { sourceUrl altText mediaDetails { width height } } }
        headerPhone headerEmail
        headerCtaButton ${LINK}
        headerSocialLinks { socialIcon socialUrl }
      }
      footerAcfHeadless {
        footerLogo { node { sourceUrl altText mediaDetails { width height } } }
        footerAboutText footerCompanyRegistration footerQuickLinksHeading footerContactHeading
        footerAddress
        footerCtaButton ${LINK}
        footerWatermarkText footerCopyright
        footerBottomLinks { bottomLink ${LINK} }
      }
      teamCtaAcfHeadless {
        teamCtaEyebrow teamCtaHeading teamCtaText
        teamCtaButton1 ${LINK}
        teamCtaButton2 ${LINK}
        teamCtaPhoneLabel teamCtaPhone teamCtaEmailLabel teamCtaEmail
      }
    }
    menu(id: "${MENU_SLUG}", idType: SLUG) {
      menuItems(first: 100) { nodes { id label uri parentId } }
    }
  }
`;

export interface SiteGlobals {
  stockist: StockistSettings | null;
  cookie: CookieSettingsRaw | null;
  banner: BannerData | null;
}

export interface SiteData {
  header: HeaderAcfRaw | null;
  footer: FooterAcfRaw | null;
  teamCta: TeamCtaAcf | null;
  menuItems: MenuItemRaw[];
  // null until the plugin field is live on WP; callers then fall back to their own REST fetch
  globals: SiteGlobals | null;
}

interface SiteRaw {
  arkGlobals?: string | null;
  headerFooterAcfHeadless: {
    headerAcfHeadless: HeaderAcfRaw | null;
    footerAcfHeadless: FooterAcfRaw | null;
    teamCtaAcfHeadless: TeamCtaAcf | null;
  } | null;
  menu: { menuItems: { nodes: MenuItemRaw[] } } | null;
}

// Inner fn throws on failure so a failed fetch is never cached; getSite below turns it into an empty fallback
async function loadSite(): Promise<SiteRaw> {
  "use cache";
  // the bundled settings live in this entry too, so their old clear tags (stockists / cookies / banner) still refresh them
  cacheTag(...siteTags(), ...stockistTags(), ...cookieTags(), ...bannerTags());
  cacheLife("weeks");

  try {
    return await fetchGraphQL<SiteRaw>(siteQuery(true));
  } catch {
    // plugin field not on WP yet (or failed): same query without it, settings are then fetched the old way
    return fetchGraphQL<SiteRaw>(siteQuery(false));
  }
}

function parseGlobals(json: string | null | undefined): SiteGlobals | null {
  if (!json) return null;
  try {
    return JSON.parse(json) as SiteGlobals;
  } catch {
    return null;
  }
}

export const getSite = cache(async (): Promise<SiteData> => {
  try {
    const data = await loadSite();
    const acf = data.headerFooterAcfHeadless;
    return {
      header: acf?.headerAcfHeadless ?? null,
      footer: acf?.footerAcfHeadless ?? null,
      teamCta: acf?.teamCtaAcfHeadless ?? null,
      menuItems: data.menu?.menuItems.nodes ?? [],
      globals: parseGlobals(data.arkGlobals),
    };
  } catch {
    return { header: null, footer: null, teamCta: null, menuItems: [], globals: null };
  }
});
