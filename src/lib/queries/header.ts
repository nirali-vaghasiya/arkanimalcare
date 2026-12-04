// src/lib/queries/header.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import { clean, wpPath } from "@/lib/wpLink";
import { getMenu, getMenuId } from "@/lib/queries/menu";
import type { HeaderAcfRaw, HeaderData } from "@/types/header";

const HEADER_QUERY = `
  query HeaderSettings {
    headerFooterAcfHeadless {
      headerAcfHeadless {
        headerLogo { node { sourceUrl altText mediaDetails { width height } } }
        headerPhone headerEmail
        headerCtaButton { url title target }
        headerSocialLinks { socialIcon socialUrl }
      }
    }
  }
`;

// keep only the <svg> block, so a wrongly pasted <a> or <script> in the ACF field cannot break or poison the markup
const svgOnly = (html: string) => clean(html).match(/<svg[\s\S]*?<\/svg>/i)?.[0] ?? "";

async function getAcf(): Promise<HeaderAcfRaw | null> {
  try {
    const data = await fetchGraphQL<{ headerFooterAcfHeadless: { headerAcfHeadless: HeaderAcfRaw | null } | null }>(HEADER_QUERY);
    return data.headerFooterAcfHeadless?.headerAcfHeadless ?? null;
  } catch {
    return null;
  }
}

// layout calls this once; ACF and the menu id are independent, so they load in parallel
export async function getHeader(): Promise<HeaderData> {
  const [acf, menuId] = await Promise.all([getAcf(), getMenuId("headerAcfHeadless", "headerMenu")]);
  const menu = await getMenu(menuId);
  const logo = acf?.headerLogo?.node;

  const socials = (acf?.headerSocialLinks ?? []).flatMap((s) =>
    svgOnly(s.socialIcon ?? "") && s.socialUrl ? [{ icon: svgOnly(s.socialIcon ?? ""), url: s.socialUrl }] : [],
  );

  const cta = acf?.headerCtaButton?.url ? acf.headerCtaButton : null;
  // WP menu also holds the stockist link; it is already the CTA button, so drop the duplicate
  const ctaHref = wpPath(cta?.url, "");

  return {
    logo: logo
      ? { src: logo.sourceUrl, alt: logo.altText || "Ark Animal Care", width: logo.mediaDetails?.width ?? 120, height: logo.mediaDetails?.height ?? 60 }
      : null,
    phone: clean(acf?.headerPhone),
    email: clean(acf?.headerEmail),
    cta,
    socials,
    menu: menu.filter((item) => item.href !== ctaHref),
  };
}
