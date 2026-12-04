// src/components/layout/SocialLinks.tsx
import type { HeaderSocial } from "@/types/header";

// icon is admin-entered SVG markup from ACF, so it renders as raw html
export default function SocialLinks({ socials, size }: { socials: HeaderSocial[]; size: "sm" | "md" }) {
  const sizeClass = size === "sm" ? "[&>svg]:h-4 [&>svg]:w-4" : "[&>svg]:h-5 [&>svg]:w-5";
  return (
    <>
      {socials.map((s) => (
        <a
          key={s.url}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={new URL(s.url).hostname.replace(/^www./, "")}
          className={`transition-opacity hover:opacity-80 ${sizeClass}`}
          dangerouslySetInnerHTML={{ __html: s.icon }}
        />
      ))}
    </>
  );
}
