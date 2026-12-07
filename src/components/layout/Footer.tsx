// src/components/layout/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/layout/SocialLinks";
import ArrowIcon from "@/components/ui/ArrowIcon";
import ShineWord from "@/components/ui/ShineWord";
import { wpPath } from "@/lib/wpLink";
import type { FooterData } from "@/types/footer";
import type { HeaderSocial } from "@/types/header";

const BOTTOM_LINK = "relative inline-block transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

// socials are shared with the header (one place to edit in WP)
export default function Footer({ data, socials }: { data: FooterData; socials: HeaderSocial[] }) {
  const { logo, cta } = data;

  return (
    <footer className="mt-auto bg-dark text-dark-text">
      {/* main columns */}
      <div className="relative">
        <div className="relative mx-auto grid max-w-[1460px] gap-10 px-4 pt-14 pb-6 sm:px-6 lg:px-8 md:grid-cols-12 md:divide-x md:divide-white/10 lg:px-8">
          <div className="md:col-span-4 md:pr-8">
            {logo && (
              <div className="inline-flex rounded-lg bg-white p-2">
                <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-12 w-auto" />
              </div>
            )}
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{data.aboutText}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed">{data.companyRegistration}</p>
            <div className="mt-5 flex gap-3 [&>a]:flex [&>a]:h-9 [&>a]:w-9 [&>a]:items-center [&>a]:justify-center [&>a]:rounded-full [&>a]:border [&>a]:border-white/30 [&>a]:transition-colors [&>a:hover]:border-primary [&>a:hover]:bg-primary">
              <SocialLinks socials={socials} size="sm" />
            </div>
          </div>

          <div className="md:col-span-3 md:px-8">
            <h3 className="text-sm font-bold tracking-widest text-white uppercase">{data.quickLinksHeading}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {data.quickLinks.map((link) => (
                <li key={link.id}>
                  <Link href={link.href} className={BOTTOM_LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <h3 className="text-sm font-bold tracking-widest text-white uppercase">{data.contactHeading}</h3>
            {/* address is a WYSIWYG field (address, phone, email), so it renders as html */}
            <div
              className="mt-4 space-y-2 text-sm leading-relaxed [&_a]:transition-colors [&_a:hover]:text-white [&_a]:relative [&_a]:inline-block [&_a]:after:absolute [&_a]:after:-bottom-1 [&_a]:after:left-0 [&_a]:after:h-0.5 [&_a]:after:w-0 [&_a]:after:bg-white [&_a]:after:transition-all [&_a]:after:duration-300 [&_a:hover]:after:w-full"
              dangerouslySetInnerHTML={{ __html: data.addressHtml }}
            />
            {cta && (
              <Link
                href={wpPath(cta.url, "/")}
                target={cta.target || undefined}
                className="btn-shine group mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {cta.title}
                <ArrowIcon />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* full-bleed gradient watermark */}
      <div aria-hidden className="relative select-none overflow-hidden border-t border-white/10 pt-6">
        <p className="-mb-2 flex justify-center gap-[0.25em] text-[10vw] leading-[0.85] font-extrabold whitespace-nowrap uppercase sm:text-[9vw] lg:-mb-4 lg:text-[8vw] [-webkit-mask-image:linear-gradient(to_bottom,white,transparent)] [mask-image:linear-gradient(to_bottom,white,transparent)]">
          {data.watermarkWords.map((word) => (
            <ShineWord key={word}>{word}</ShineWord>
          ))}
        </p>

        <div className="relative mx-auto max-w-[1460px] px-4 pb-5 text-center text-xs text-dark-text/70 sm:px-6 lg:px-8 mt-3 pt-[15px] flex items-center lg:justify-between justify-center lg:flex-nowrap flex-wrap">
          <p>{data.copyright}</p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {data.bottomLinks.map((l) => (
              <Link key={l.url} href={wpPath(l.url, "/")} target={l.target || undefined} className={BOTTOM_LINK}>
                {l.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
