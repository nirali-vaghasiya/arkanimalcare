// src/components/layout/Newsletter.tsx
// "Keep in touch" strip — placed on the home page, after <TeamCTA />
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { clean, wpPath } from "@/lib/wpLink";
import type { WPLink } from "@/types/home";

interface NewsletterProps {
  icon?: string | null;
  title?: string | null;
  description?: string | null;
  link?: WPLink | null;
}

// props come from the home ACF "Keep in touch" tab
export default function Newsletter({ icon, title, description, link }: NewsletterProps) {
  if (!clean(title) || !link) return null;

  return (
    <section className="mx-auto w-full max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-[#e5e2dd] bg-newsletter px-6 py-12 md:px-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(var(--color-border) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
            maskImage: "radial-gradient(ellipse at center, black 0%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 0%, transparent 72%)",
          }}
        />
        <div className="animate-float-slow pointer-events-none absolute -top-10 -right-10 hidden h-40 w-40 rounded-full bg-primary/5 md:block" />
        <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="max-w-md">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-xl text-primary">
              {clean(icon)}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-dark">{clean(title)}</h2>
            <p className="mt-3 text-muted">
              {clean(description)}
            </p>
          </div>
          <Link
            href={wpPath(link.url, "/")}
            className="btn-shine group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
          >
            {link.title}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
