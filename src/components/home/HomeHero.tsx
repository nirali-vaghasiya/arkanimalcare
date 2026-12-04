// src/components/home/HomeHero.tsx
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { clean, wpPath } from "@/lib/wpLink";
import type { HomeAcf } from "@/types/home";

const btn = "btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors";

export default function HomeHero({ acf }: { acf: HomeAcf }) {
  const image = acf.heroImage?.node;
  const primary = acf.heroButton1;
  const secondary = acf.heroButton2;

  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-primary/5 md:h-[560px] md:w-[560px]"
      />
      <div className="relative mx-auto grid max-w-[1460px] gap-10 px-4 sm:px-6 lg:px-8 py-10 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {clean(acf.heroEyebrow)}
          </span>
          <h1
            className="animate-fade-up mt-5 text-5xl leading-[1.05] tracking-tight text-ink-dark md:text-[3.75rem]"
            style={{ animationDelay: "0.1s" }}
          >
            {clean(acf.heroHeadingLine1)}
            <br />
            <span className="relative inline-block text-primary">
              {clean(acf.heroHeadingHighlight)}
              <svg
                aria-hidden
                viewBox="0 0 300 16"
                className="absolute -bottom-2 left-0 h-3 w-full text-primary/30"
                preserveAspectRatio="none"
              >
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-md text-lg leading-8 text-muted" style={{ animationDelay: "0.2s" }}>
            {clean(acf.heroText)}
          </p>
          <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
            {primary && (
              <Link href={wpPath(primary.url, "/our-products/")} className={`${btn} bg-primary text-white hover:bg-primary-alt`}>
                {primary.title}
                <ArrowIcon />
              </Link>
            )}
            {secondary && (
              <Link
                href={wpPath(secondary.url, "/find-your-nearest-stockist/")}
                className={`${btn} border border-border bg-white text-ink-dark hover:bg-[#f2f2f2]`}
              >
                {secondary.title}
              </Link>
            )}
          </div>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm"
            style={{ animationDelay: "0.4s" }}
          >
            {acf.heroStats?.map((s) => (
              <div key={s.statLabel}>
                <p className="text-2xl font-extrabold text-ink-dark">{s.statValue}</p>
                <p className="text-muted">{s.statLabel}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-fade-up relative" style={{ animationDelay: "0.2s" }}>
          <div className="absolute -inset-4 -z-10 hidden rounded-[2rem] bg-primary/5 md:block" />
          <div className="relative h-72 w-full overflow-hidden rounded-[1.75rem] shadow-2xl md:h-[26rem]">
            {image && (
              <Image
                src={image.sourceUrl}
                alt={image.altText ?? ""}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-black/5" />
          </div>
          <div className="animate-float-slow absolute -bottom-6 -left-6 hidden max-w-[220px] items-start gap-2 rounded-xl border border-border bg-white p-4 shadow-lg md:flex">
            <span className="mt-0.5 text-2xl leading-none text-primary/30">“</span>
            <div>
              <p className="text-sm font-bold text-ink-dark">{clean(acf.heroNoteTitle)}</p>
              <p className="mt-1 text-xs text-muted">{clean(acf.heroNoteText)}</p>
            </div>
          </div>
          <div className="absolute -top-5 -right-5 hidden rounded-full bg-primary px-4 py-2 text-center shadow-lg md:block">
            <p className="text-base leading-none font-extrabold text-white">{clean(acf.heroBadgeYear)}</p>
            <p className="text-[10px] leading-none text-white/80">{clean(acf.heroBadgeLabel)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
