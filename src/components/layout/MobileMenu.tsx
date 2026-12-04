// src/components/layout/MobileMenu.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import SocialLinks from "@/components/layout/SocialLinks";
import { wpPath } from "@/lib/wpLink";
import type { HeaderData } from "@/types/header";

interface Props {
  data: HeaderData;
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ data, open, onClose }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/50 transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* 320px drawer sliding in from the right */}
      <div
        className={`fixed top-0 right-0 z-40 flex h-full w-[320px] max-w-[95vw] flex-col bg-dark text-dark-text shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex min-h-0 flex-1 flex-col justify-start gap-6 overflow-y-auto px-6 pt-24 pb-14">
          {data.menu.map((link) =>
            link.children.length ? (
              <div key={link.id} className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Link href={link.href} onClick={onClose} className="text-lg font-bold tracking-wide uppercase">
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={openId === link.id ? `Hide ${link.label}` : `Show ${link.label}`}
                    aria-expanded={openId === link.id}
                    onClick={() => setOpenId((id) => (id === link.id ? null : link.id))}
                    className="flex h-7 w-7 items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 12 8"
                      className={`h-2.5 w-2.5 fill-none stroke-current transition-transform duration-200 ${openId === link.id ? "rotate-180" : ""}`}
                    >
                      <path d="M1.5 1.5L6 6l4.5-4.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
                {openId === link.id && (
                  <div className="flex flex-col gap-3">
                    {link.children.map((child) => (
                      <Link
                        key={child.id}
                        href={child.href}
                        onClick={onClose}
                        className="text-sm font-medium tracking-wide text-dark-text/70 uppercase"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.id} href={link.href} onClick={onClose} className="text-lg font-bold tracking-wide uppercase">
                {link.label}
              </Link>
            ),
          )}
          {data.cta && (
            <Link
              href={wpPath(data.cta.url, "/")}
              target={data.cta.target || undefined}
              onClick={onClose}
              className="btn-shine mt-4 mb-2 w-fit shrink-0 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white"
            >
              {data.cta.title}
            </Link>
          )}
        </nav>
        {data.socials.length > 0 && (
          <div className="flex items-center justify-center gap-5 border-t border-white/10 py-6">
            <SocialLinks socials={data.socials} size="md" />
          </div>
        )}
      </div>
    </>
  );
}
