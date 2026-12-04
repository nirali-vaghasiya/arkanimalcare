// src/types/footer.ts
import type { HeaderLogo, NavItem, WpLink } from "@/types/header";

export interface FooterData {
  logo: HeaderLogo | null;
  aboutText: string;
  companyRegistration: string;
  quickLinksHeading: string;
  quickLinks: NavItem[];
  contactHeading: string;
  addressHtml: string;
  cta: WpLink | null;
  watermarkWords: string[];
  copyright: string;
  bottomLinks: WpLink[];
}

export interface FooterAcfRaw {
  footerLogo: { node: { sourceUrl: string; altText: string; mediaDetails: { width: number; height: number } | null } | null } | null;
  footerAboutText: string | null;
  footerCompanyRegistration: string | null;
  footerQuickLinksHeading: string | null;
  footerContactHeading: string | null;
  footerAddress: string | null;
  footerCtaButton: WpLink | null;
  footerWatermarkText: string | null;
  footerCopyright: string | null;
  footerBottomLinks: { bottomLink: WpLink | null }[] | null;
}
