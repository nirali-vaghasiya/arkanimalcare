// src/components/layout/Header.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import SocialIcon, { type SocialPlatform } from "@/components/ui/SocialIcon";

// TODO: replace with WPGraphQL menu query once the header nav menu location is confirmed (.clauderules F2)
const NAV_LINKS = [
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
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // lock body scroll while the full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      {/* contact strip — desktop only */}
      <div className="hidden bg-primary lg:block">
        <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-4 px-6 py-2 text-white">
          <div className="flex items-center gap-6 text-xs font-medium">
            <a href="tel:+35345433203" className="transition-opacity hover:opacity-80">
              +353 45 433203
            </a>
            <a href="mailto:info@arkanimalcare.ie" className="transition-opacity hover:opacity-80">
              info@arkanimalcare.ie
            </a>
          </div>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="transition-opacity hover:opacity-80"
              >
                <SocialIcon platform={s.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* main row — logo, nav, cta */}
      <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-6 px-4 py-4 lg:px-6">
        <Link href="/" className="shrink-0">
          <Image
            src="https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2017/09/logo150.png"
            alt="Ark Animal Care"
            width={120}
            height={60}
            className="h-11 w-auto lg:h-15"
            priority
          />
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="group relative">
                <Link href={link.href} className="text-sm font-semibold tracking-wide text-ink-dark uppercase">
                  {link.label}
                </Link>
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/find-your-nearest-stockist/"
          className="btn-shine hidden shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-primary-alt lg:inline-flex"
        >
          Find Your Nearest Stockist
        </Link>

        {/* mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="z-50 flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          <div className="flex h-4 w-6 flex-col justify-between">
            <span className={`h-0.5 w-full transition-transform ${menuOpen ? "translate-y-[7px]  bg-white  rotate-45" : " bg-ink-dark "}`} />
            <span className={`h-0.5 w-full transition-opacity ${menuOpen ? "opacity-0" : " bg-ink-dark "}`} />
            <span className={`h-0.5 w-full transition-transform ${menuOpen ? "-translate-y-[7px]  bg-white  -rotate-45" : " bg-ink-dark "}`} />
          </div>
        </button>
      </div>

      {/* mobile full-screen menu */}
      <div
        className={`fixed inset-0 top-0 z-40 flex flex-col bg-dark text-dark-text transition-opacity duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-1 flex-col items-center justify-center gap-6 px-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-bold tracking-wide uppercase"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/find-your-nearest-stockist/"
            onClick={() => setMenuOpen(false)}
            className="btn-shine mt-4 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white"
          >
            Find Your Nearest Stockist
          </Link>
        </nav>
        <div className="flex items-center justify-center gap-5 border-t border-white/10 py-6">
          {SOCIAL_LINKS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <SocialIcon platform={s.platform} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
