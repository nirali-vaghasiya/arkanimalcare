// src/components/product/template/TemplateTestimonials.tsx
import type { ProductTemplate } from "@/types/productTemplate";
import TemplateVideo from "@/components/product/template/TemplateVideo";

export default function TemplateTestimonials({ template: t }: { template: ProductTemplate }) {
  if (t.quotes.length === 0 && !t.testimonialVideo) return null;
  return (
    <section id="farmer-stories" className="mx-auto max-w-[1460px] scroll-mt-28 px-6 py-6">
      <div className="rounded-2xl bg-warm p-6 md:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">Trusted on the farm.</h2>
        <p className="mt-2 text-xs font-bold tracking-widest text-primary uppercase">What farmers say</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {t.quotes.map((q) => (
              <blockquote key={q.text} className="rounded-xl border-l-4 border-primary bg-white p-6 text-ink">
                <p className="leading-7 italic">{q.text}</p>
                {q.author && <footer className="mt-3 text-sm font-semibold text-ink-dark">{q.author}</footer>}
              </blockquote>
            ))}
          </div>
          {t.testimonialVideo && <TemplateVideo url={t.testimonialVideo} title="Farmer testimonial" />}
        </div>
      </div>
    </section>
  );
}
