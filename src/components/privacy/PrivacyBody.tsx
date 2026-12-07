// src/components/privacy/PrivacyBody.tsx
import SectionNav from "@/components/ui/SectionNav";
import { clean } from "@/lib/wpLink";
import type { PrivacyAcf } from "@/types/privacy";

// anchor id comes from the title so admins can reorder rows freely
const toId = (title: string, i: number) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `section-${i + 1}`;

export default function PrivacyBody({ acf }: { acf: PrivacyAcf }) {
  const sections = (acf.policySections ?? []).map((s, i) => ({ ...s, id: toId(s.sectionTitle, i) }));

  return (
    <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
            <SectionNav items={sections.map(({ id, sectionTitle }) => ({ id, title: sectionTitle }))} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="rounded-2xl bg-warm p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">{clean(acf.companyLabel)}</p>
            <p className="mt-2 font-bold text-ink-dark">{clean(acf.companyName)}</p>
            <p className="text-muted">{clean(acf.companyAddress)}</p>
            <p className="mt-4 leading-7 text-muted">{clean(acf.companyIntroText)}</p>
          </div>

          <div className="mt-8 grid gap-10">
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="scroll-mt-40">
                <h2 className="flex gap-3 text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">
                  <span className="text-primary">{i + 1}.</span>
                  {s.sectionTitle}
                </h2>
                {/* WYSIWYG html from WP admin (trusted editors only) */}
                <div
                  className="mt-4 grid gap-4 leading-7 text-muted [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline [&_li]:pl-1 [&_strong]:text-ink-dark [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6"
                  dangerouslySetInnerHTML={{ __html: s.sectionContent ?? "" }}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
