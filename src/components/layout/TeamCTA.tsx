// src/components/layout/TeamCTA.tsx
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface TeamCTAProps {
  eyebrow?: string;
  heading?: string;
  text?: string;
}


// shared "talk to the team" strip — used on the homepage and other pages, content can vary slightly via props
export default function TeamCTA({
  eyebrow = "Talk to the Ark team",
  heading = "A real person when you need advice.",
  text = "Questions about a product or where to find it? We're here to help.",
}: TeamCTAProps) {
  return (
    <section className="mx-auto max-w-[1460px] px-6 py-6 md:py-10">
      <div className="relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-ink p-8 text-dark-text md:flex-row md:items-center md:justify-between md:p-10">
        <span aria-hidden className="pointer-events-none absolute -top-10 -left-6 font-serif text-[9rem] leading-none text-white/[0.04] select-none">
          “
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-0 h-56 w-56 -translate-y-1/2 translate-x-1/3 rounded-full bg-primary/10 blur-2xl"
        />

        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="badge-eyebrow-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-[#efa8a8]" />
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white md:text-3xl">{heading}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 opacity-80">{text}</p>
        </div>

        <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link
            href="/contact-us/"
            className="btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
          >
            Contact the team
            <ArrowIcon />
          </Link>
          <Link
            href="/find-your-nearest-stockist/"
            className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-ink-dark transition-colors hover:bg-[#f2f2f2]"
          >
            Find a stockist
          </Link>
        </div>
      </div>
    </section>
  );
}
