// src/components/product/BolusInfo.tsx
import Image from "next/image";

export interface BolusInfoData {
  id: string;
  name: string;
  src: string;
  tagline: string;
  paragraphs: string[];
  feeding: string[];
  facts: { label: string; text: string }[];
}

export default function BolusInfo({ data, flip }: { data: BolusInfoData; flip?: boolean }) {
  return (
    <section id={data.id} className="mx-auto max-w-[1460px] scroll-mt-40 px-4 py-8 sm:px-6 md:py-10 lg:px-8">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div className={`overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-ink/5 lg:sticky lg:top-40 ${flip ? "lg:order-2" : ""}`}>
          <Image src={data.src} alt={`${data.name} pack shot box`} width={1030} height={773} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
        </div>

        <div className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">{data.name}</h2>
          <p className="mt-2 text-sm font-semibold tracking-wider text-primary uppercase">{data.tagline}</p>
          <div className="mt-4 grid gap-4 leading-7 text-muted">
            {data.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-warm p-6 sm:p-8">
            <h3 className="text-lg font-bold text-ink-dark">Feeding advice</h3>
            <ul className="mt-3 grid gap-2.5">
              {data.feeding.map((f) => (
                <li key={f} className="flex gap-3 leading-7 text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-6 grid gap-3">
            {data.facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-border bg-white p-5">
                <dt className="text-xs font-semibold tracking-wider text-primary uppercase">{f.label}</dt>
                <dd className="mt-1.5 leading-7 text-muted">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
