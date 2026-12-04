// src/components/layout/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import SocialIcon, { type SocialPlatform } from "@/components/ui/SocialIcon";
import ArrowIcon from "@/components/ui/ArrowIcon";
import ShineWord from "@/components/ui/ShineWord";

// TODO: move to WPGraphQL footer content source once confirmed (.clauderules H6)
const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Our Products", href: "/our-products_en/" },
  { label: "Bolus Range", href: "/brand/bolus-range/" },
  { label: "News", href: "/news/" },
  { label: "Contact Us", href: "/contact-us/" },
];

const SOCIAL_LINKS: { label: string; platform: SocialPlatform; href: string }[] = [
  { label: "Facebook", platform: "facebook", href: "https://www.facebook.com/arkanimalcareltd" },
  { label: "Instagram", platform: "instagram", href: "https://www.instagram.com/fortehealthcareltd/" },
  { label: "TikTok", platform: "tiktok", href: "https://www.tiktok.com/@arkanimalcare" },
  { label: "YouTube", platform: "youtube", href: "https://www.youtube.com/@ArkAnimalCareLtd" },
  { label: "X (Twitter)", platform: "twitter", href: "https://twitter.com/arkanimalcare" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-dark text-dark-text">
      {/* main columns */}
      <div className="relative">
        <div className="relative mx-auto grid max-w-[1460px] gap-10 px-4 pt-14 pb-6 sm:px-6 lg:px-8 md:grid-cols-12 md:divide-x md:divide-white/10 lg:px-8">
          <div className="md:col-span-4 md:pr-8">
            <div className="inline-flex rounded-lg bg-white p-2">
              <Image
                src="https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2017/09/logo150.png"
                alt="Ark Animal Care"
                width={120}
                height={60}
                className="h-12 w-auto"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Practical animal care, since 1987. Rooted in Ireland, trusted by
              farmers across the country.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed">
             Company Registration Number: 117201
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-primary hover:bg-primary"
                >
                  <SocialIcon platform={s.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:px-8">
            <h3 className="text-sm font-bold tracking-widest text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <h3 className="text-sm font-bold tracking-widest text-white uppercase">
              Get In Touch
            </h3>
            <div className="mt-4 space-y-2 text-sm leading-relaxed">
              <p>Newbridge Industrial Estate, Newbridge, Co. Kildare, W12 YF63, Ireland</p>
              <p>
                <a href="tel:+35345433203" className="transition-colors hover:text-primary">
                  +353 45 433203
                </a>
              </p>
              <p>
                <a href="mailto:info@arkanimalcare.ie" className="transition-colors hover:text-primary">
                  info@arkanimalcare.ie
                </a>
              </p>
            </div>
            <Link
              href="/find-your-nearest-stockist/"
              className="btn-shine group mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Find a stockist
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>

      {/* full-bleed gradient watermark */}
      <div aria-hidden className="relative select-none overflow-hidden border-t border-white/10 pt-6">
        <p className="-mb-2 flex justify-center gap-[0.25em] text-[10vw] leading-[0.85] font-extrabold whitespace-nowrap uppercase sm:text-[9vw] lg:-mb-4 lg:text-[8vw] [-webkit-mask-image:linear-gradient(to_bottom,white,transparent)] [mask-image:linear-gradient(to_bottom,white,transparent)]">
          {["Ark", "Animal", "Care"].map((word) => (
            <ShineWord key={word}>{word}</ShineWord>
          ))}
        </p>

        <div className="relative mx-auto max-w-[1460px] px-4 pb-5 text-center text-xs text-dark-text/70 sm:px-6 lg:px-8 mt-3 pt-[15px] flex items-center lg:justify-between justify-center lg:flex-nowrap flex-wrap">
          <p>© Copyright - Ark Animal Care 2026 Part of Forte Healthcare Group</p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a href="https://fortehealthcare.com/" className="transition-colors hover:text-primary">
              www.fortehealthcare.com
            </a>
            <Link href="/terms-of-sale/" className="transition-colors hover:text-primary">
              Terms of Sale
            </Link>
            <Link href="/privacy-policy/" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="https://www.digitalideas.ie/" className="transition-colors hover:text-primary">
              Web Development by Digital Ideas
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
