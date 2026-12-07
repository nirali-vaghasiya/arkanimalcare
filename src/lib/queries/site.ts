// src/lib/queries/site.ts
// ONE GraphQL call for everything global (header, footer, TeamCTA, menu).
// React cache() = layout + TeamCTA (+ any page) share the same result inside one render, so WP is hit once.
import { cache } from "react";
import { fetchGraphQL } from "@/lib/graphql-client";
import type { FooterAcfRaw } from "@/types/footer";
import type { HeaderAcfRaw, MenuItemRaw } from "@/types/header";
import type { TeamCtaAcf } from "@/types/teamCta";

const LINK = "{ url title target }";

// header + footer share this menu (the only WP menu); the ACF menu-id fields are not exposed in GraphQL
const MENU_SLUG = "main-menu";

const SITE_QUERY = `
  query SiteGlobals {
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

export interface SiteData {
  header: HeaderAcfRaw | null;
  footer: FooterAcfRaw | null;
  teamCta: TeamCtaAcf | null;
  menuItems: MenuItemRaw[];
}

interface SiteRaw {
  headerFooterAcfHeadless: {
    headerAcfHeadless: HeaderAcfRaw | null;
    footerAcfHeadless: FooterAcfRaw | null;
    teamCtaAcfHeadless: TeamCtaAcf | null;
  } | null;
  menu: { menuItems: { nodes: MenuItemRaw[] } } | null;
}

export const getSite = cache(async (): Promise<SiteData> => {
  try {
    const data = await fetchGraphQL<SiteRaw>(SITE_QUERY);
    const acf = data.headerFooterAcfHeadless;
    return {
      header: acf?.headerAcfHeadless ?? null,
      footer: acf?.footerAcfHeadless ?? null,
      teamCta: acf?.teamCtaAcfHeadless ?? null,
      menuItems: data.menu?.menuItems.nodes ?? [],
    };
  } catch {
    return { header: null, footer: null, teamCta: null, menuItems: [] };
  }
});
