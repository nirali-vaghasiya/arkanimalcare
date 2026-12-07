// src/lib/queries/footer.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import { getMenu, getMenuId } from "@/lib/queries/menu";
import { clean, wpPath } from "@/lib/wpLink";
import type { FooterAcfRaw, FooterData } from "@/types/footer";

const FOOTER_QUERY = `
  query FooterSettings {
    headerFooterAcfHeadless {
      footerAcfHeadless {
        footerLogo { node { sourceUrl altText mediaDetails { width height } } }
        footerAboutText footerCompanyRegistration footerQuickLinksHeading footerContactHeading
        footerAddress
        footerCtaButton { url title target }
        footerWatermarkText footerCopyright
        footerBottomLinks { bottomLink { url title target } }
      }
    }
  }
`;

async function getAcf(): Promise<FooterAcfRaw | null> {
  try {
    const data = await fetchGraphQL<{ headerFooterAcfHeadless: { footerAcfHeadless: FooterAcfRaw | null } | null }>(FOOTER_QUERY);
    return data.headerFooterAcfHeadless?.footerAcfHeadless ?? null;
  } catch {
    return null;
  }
}

// layout calls this once; ACF and the menu id are independent, so they load in parallel
export async function getFooter(): Promise<FooterData> {
  const [acf, menuId] = await Promise.all([getAcf(), getMenuId("footerAcfHeadless", "footerMenu")]);
  const menu = await getMenu(menuId);
  const logo = acf?.footerLogo?.node;
  const cta = acf?.footerCtaButton?.url ? acf.footerCtaButton : null;
  const ctaHref = wpPath(cta?.url, "");
  const bottomLinks = (acf?.footerBottomLinks ?? []).flatMap((l) => (l.bottomLink?.url ? [l.bottomLink] : []));
  const watermark = clean(acf?.footerWatermarkText).split(/\s+/).filter(Boolean);

  return {
    logo: logo
      ? { src: logo.sourceUrl, alt: logo.altText || "Ark Animal Care", width: logo.mediaDetails?.width ?? 120, height: logo.mediaDetails?.height ?? 60 }
      : null,
    aboutText: clean(acf?.footerAboutText),
    companyRegistration: clean(acf?.footerCompanyRegistration),
    quickLinksHeading: clean(acf?.footerQuickLinksHeading),
    // quick links are top-level only, and the stockist link is already the CTA button
    quickLinks: menu.filter((m) => m.href !== ctaHref),
    contactHeading: clean(acf?.footerContactHeading),
    addressHtml: clean(acf?.footerAddress),
    cta,
    watermarkWords: watermark,
    copyright: clean(acf?.footerCopyright),
    bottomLinks,
  };
}
