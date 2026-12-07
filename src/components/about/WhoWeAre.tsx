// src/components/about/WhoWeAre.tsx
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { clean, wpPath } from "@/lib/wpLink";
import type { AboutAcf } from "@/types/about";

const btn = "btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors";

export default function WhoWeAre({ acf }: { acf: AboutAcf }) {
  const button = acf.whoButton;

  return (
    <section className="mx-auto max-w-[1460px] px-4 sm:px-6 lg:px-8 py-10 md:py-12">
      <div className="rounded-2xl bg-warm p-6 sm:p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {clean(acf.whoEyebrow)}
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{clean(acf.whoHeading)}</h2>
          </div>
          <div className="space-y-4 leading-7 text-muted">
            {/* WYSIWYG html from WP admin (trusted editors only) */}
            <div
              className="space-y-4 [&_strong]:font-semibold [&_strong]:text-ink-dark"
              dangerouslySetInnerHTML={{ __html: acf.whoText ?? "" }}
            />
            {button && (
              <Link href={wpPath(button.url, "/contact-us/")} className={`${btn} bg-primary text-white hover:bg-primary-alt`}>
                {button.title}
                <ArrowIcon />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
