// src/lib/queries/header.ts
import { clean, wpPath } from "@/lib/wpLink";
import { buildTree } from "@/lib/queries/menu";
import { getSite } from "@/lib/queries/site";
import type { HeaderData } from "@/types/header";

// keep only the <svg> block, so a wrongly pasted <a> or <script> in the ACF field cannot break or poison the markup
const svgOnly = (html: string) => clean(html).match(/<svg[\s\S]*?<\/svg>/i)?.[0] ?? "";

// layout calls this once; all global data comes from the single getSite() query
export async function getHeader(): Promise<HeaderData> {
  const { header: acf, menuItems } = await getSite();
  const menu = buildTree(menuItems);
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
