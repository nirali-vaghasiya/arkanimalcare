// src/components/product/template/TemplateProtocol.tsx
import type { ProductTemplate } from "@/types/productTemplate";

export default function TemplateProtocol({ template: t }: { template: ProductTemplate }) {
  if (t.protocol.length === 0) return null;
  return (
    <section className="mx-auto max-w-[1460px] px-6 py-6">
      <div className="rounded-2xl bg-warm p-6 md:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">{t.protocolHeading}</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.protocol.map((p) => (
            <div key={p.title}>
              <dt className="text-xs font-bold tracking-widest text-ink-dark uppercase">{p.title}</dt>
              <dd className="mt-1 text-sm text-muted">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
