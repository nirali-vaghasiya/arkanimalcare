// src/components/layout/Header.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MobileMenu from "@/components/layout/MobileMenu";
import SocialLinks from "@/components/layout/SocialLinks";
import { wpPath } from "@/lib/wpLink";
import type { HeaderData } from "@/types/header";

export default function Header({ data }: { data: HeaderData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [closed, setClosed] = useState(false); // desktop dropdown forced shut after a link click
  const pathname = usePathname();

  // also close on any route change (back/forward, other links)
  useEffect(() => {
    setClosed(true);
  }, [pathname]);

  // lock body scroll while the full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const { logo, phone, email, cta, socials, menu } = data;
  const hasStrip = phone || email || socials.length > 0;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      {/* contact strip — desktop only */}
      {hasStrip && (
        <div className="hidden bg-primary lg:block">
          <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-2 text-white">
            <div className="flex items-center gap-6 text-xs font-medium">
              {phone && (
                // tel: link needs digits only
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="transition-opacity hover:opacity-80">
                  {phone}
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`} className="transition-opacity hover:opacity-80">
                  {email}
                </a>
              )}
            </div>
            <div className="flex items-center gap-3">
              <SocialLinks socials={socials} size="sm" />
            </div>
          </div>
        </div>
      )}

      {/* main row — logo, nav, cta */}
      <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          {logo && (
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-11 w-auto lg:h-15" priority />
          )}
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {menu.map((link) => (
              <li key={link.id} className="group relative" onMouseLeave={() => setClosed(false)}>
                <Link href={link.href} className="flex items-center gap-1.5 text-sm font-semibold tracking-wide whitespace-nowrap text-ink-dark uppercase">
                  {link.label}
                  {link.children.length > 0 && (
                    <svg viewBox="0 0 12 8" className="h-2.5 w-2.5 fill-none stroke-current transition-transform duration-200 group-hover:rotate-180">
                      <path d="M1.5 1.5L6 6l4.5-4.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </Link>
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />

                {link.children.length > 0 && (
                  <div
                    className={`invisible absolute top-full left-1/2 z-50 w-60 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 ${
                      // after a click/page change keep it shut until the mouse leaves the nav item
                      closed ? "pointer-events-none" : "group-hover:visible group-hover:opacity-100"
                    }`}
                  >
                    <ul className="overflow-hidden rounded-2xl border border-border bg-white py-2 shadow-2xl shadow-ink/10">
                      {link.children.map((child) => (
                        <li key={child.id}>
                          <Link
                            href={child.href}
                            onClick={() => setClosed(true)}
                            className="flex items-center justify-between px-5 py-3 text-sm font-medium text-ink-dark transition-colors hover:bg-primary/5 hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {cta && (
          <Link
            href={wpPath(cta.url, "/")}
            target={cta.target || undefined}
            className="btn-shine hidden shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-primary-alt lg:inline-flex"
          >
            {cta.title}
          </Link>
        )}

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

      <MobileMenu data={data} open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
