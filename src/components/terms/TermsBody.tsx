// src/components/terms/TermsBody.tsx
import SectionNav from "@/components/ui/SectionNav";
import { clean } from "@/lib/wpLink";
import type { TermsAcf } from "@/types/terms";

// <a href="..."> typed into the ACF text becomes a real link (only mailto:/tel:/http(s) are allowed);
// any remaining bare email becomes a mailto link
const SAFE_HREF = /^(mailto:|tel:|https?:\/\/)/i;
const A_TAG = /<a\s+[^>]*?href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;

function linkEmails(text: string, keyPrefix: string) {
  return text.split(/([\w.+-]+@[\w-]+\.[\w.-]+)/).map((part, i) =>
    i % 2 === 1 ? <a key={`${keyPrefix}-${i}`} href={`mailto:${part}`}>{part}</a> : part,
  );
}

function withLinks(text: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(A_TAG)) {
    out.push(...linkEmails(text.slice(last, m.index), `t${n}`));
    const label = m[2].replace(/<[^>]*>/g, "");
    out.push(
      SAFE_HREF.test(m[1].trim())
        ? <a key={`a${n}`} href={m[1].trim()}>{label}</a>
        : label,
    );
    last = m.index + m[0].length;
    n++;
  }
  out.push(...linkEmails(text.slice(last), `t${n}`));
  return out;
}

export default function TermsBody({ acf }: { acf: TermsAcf }) {
  const clauses = acf.clauses ?? [];
  const navItems = clauses.map((c, i) => ({ id: `clause-${i + 1}`, title: clean(c.clauseLabel) || `Clause ${i + 1}` }));

  return (
    <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className="rounded-2xl border border-border bg-white p-5 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
            <SectionNav items={navItems} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="rounded-2xl bg-warm p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-muted uppercase">{clean(acf.introLabel)}</p>
            <p className="mt-2 text-xl font-bold text-ink-dark md:text-2xl">{clean(acf.introTitle)}</p>
          </div>

          <ol className="mt-6 grid gap-4">
            {clauses.map((c, i) => (
              <li key={i} id={`clause-${i + 1}`} className="flex scroll-mt-40 gap-4 rounded-2xl border border-border bg-white p-5 sm:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <p className="min-w-0 leading-7 text-muted [&_a]:font-semibold [&_a]:text-primary hover:[&_a]:underline">
                  {withLinks(clean(c.clauseText))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
