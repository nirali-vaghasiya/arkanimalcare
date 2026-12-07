// src/components/product/BolusRange.tsx
import Image from "next/image";
import Link from "next/link";
import { bolusProducts } from "@/lib/data/products";

// same four cards on every bolus page, so they all look the same
const SHOWN = ["Calcium Bolus", "Biotin-Hoof Bolus", "Flash Bolus", "Nopa Bolus", "Udder-Vital Bolus"];

export default function BolusRange({ exclude = [], only }: { exclude?: string[]; only?: string[] }) {
  const list = only ?? SHOWN;
  const items = list
    .map((n) => bolusProducts.find((p) => p.name === n))
    .filter((p): p is (typeof bolusProducts)[number] => !!p && !exclude.includes(p.name));
  return (
    <section className="mx-auto max-w-[1460px] px-4 pb-10 sm:px-6 md:pb-12 lg:px-8">
      <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">
        Ark <span className="text-primary">Bolus</span> range
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            className="group overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-48 bg-bg-alt">
              <Image src={p.src} alt={p.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-5 transition-transform duration-500 group-hover:scale-105" />
            </div>
            <p className="p-4 text-sm font-bold tracking-wide text-ink-dark uppercase">{p.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
