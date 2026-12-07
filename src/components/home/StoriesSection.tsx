// src/components/home/StoriesSection.tsx
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { clean, wpPath } from "@/lib/wpLink";
import type { HomeAcf } from "@/types/home";

export default function StoriesSection({ acf }: { acf: HomeAcf }) {
  const link = acf.storiesLink;

  return (
    <section className="mx-auto max-w-[1460px] px-4 sm:px-6 lg:px-8 py-10 md:py-12">
      <div className="rounded-2xl bg-warm py-8 px-4 md:p-8">
        <span className="badge-eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {clean(acf.storiesEyebrow)}
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">{clean(acf.storiesHeading)}</h2>
        <p className="mt-3 max-w-xl text-muted">{clean(acf.storiesText)}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {acf.storiesQuotes?.map((q) => (
            <blockquote key={q.quoteAuthor} className="rounded-xl bg-white px-4 py-8 sm:p-8">
              <p className="text-xl leading-8">“{clean(q.quoteText)}”</p>
              <footer className="mt-4 text-sm text-muted">
                {q.quoteAuthor}
                {q.quoteProduct}
              </footer>
            </blockquote>
          ))}
        </div>
        {link && (
          <Link href={wpPath(link.url, "/product/calf-saver/")} className="group mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
            {link.title}
            <ArrowIcon />
          </Link>
        )}
      </div>
    </section>
  );
}
