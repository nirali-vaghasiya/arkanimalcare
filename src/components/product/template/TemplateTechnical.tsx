// src/components/product/template/TemplateTechnical.tsx
import type { ProductTemplate } from "@/types/productTemplate";
import TemplateVideo from "@/components/product/template/TemplateVideo";

// native <details> keeps this a server component — no client JS for the accordion
function Panel({ title, lines, open }: { title: string; lines: string[]; open?: boolean }) {
  if (lines.length === 0) return null;
  return (
    <details open={open} className="group rounded-lg border border-border border-l-primary bg-white p-4 [&[open]]:border-l-4">
      <summary className="cursor-pointer text-sm font-semibold text-ink-dark">{title}</summary>
      <div className="mt-3 space-y-1 text-sm leading-6 text-muted">
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
    </details>
  );
}

export default function TemplateTechnical({ template: t }: { template: ProductTemplate }) {
  const hasPanels = t.feeding.length + t.composition.length + t.storage.length > 0;
  if (!hasPanels && !t.productVideo) return null;
  return (
    <section id="technical-information" className="mx-auto max-w-[1460px] scroll-mt-28 px-6 py-6">
      <div className="rounded-2xl bg-warm p-6 md:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">The detail behind the product.</h2>
        <p className="mt-2 text-xs font-bold tracking-widest text-primary uppercase">Technical information</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {t.productVideo && (
            <div>
              <TemplateVideo url={t.productVideo} title="Product video" />
              {t.productVideoCaption && <p className="mt-2 text-xs text-muted">{t.productVideoCaption}</p>}
            </div>
          )}
          <div className="space-y-3">
            <Panel title="Feeding guidance" lines={t.feeding} open />
            <Panel title="Ingredients & composition" lines={t.composition} />
            <Panel title="Storage guidance" lines={t.storage} />
            {t.documentUrl && (
              <a href={t.documentUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg border border-border bg-white px-4 py-3 text-sm font-semibold text-ink-dark hover:border-primary/40">
                Download product information
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
