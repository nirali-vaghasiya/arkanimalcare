// src/lib/queries/footer.ts
import { buildTree } from "@/lib/queries/menu";
import { getSite } from "@/lib/queries/site";
import { clean, wpPath } from "@/lib/wpLink";
import type { FooterData } from "@/types/footer";

// layout calls this once; all global data comes from the single getSite() query
export async function getFooter(): Promise<FooterData> {
  const { footer: acf, menuItems } = await getSite();
  const menu = buildTree(menuItems);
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
