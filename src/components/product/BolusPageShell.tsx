// src/components/product/BolusPageShell.tsx
import Link from "next/link";
import BolusInfo, { type BolusInfoData } from "@/components/product/BolusInfo";
import BolusRange from "@/components/product/BolusRange";
import GetInTouch from "@/components/product/GetInTouch";
import TeamCTA from "@/components/layout/TeamCTA";

// hero + product block + range + contact: the shared layout of single-bolus pages
export default function BolusPageShell({ data, exclude }: { data: BolusInfoData; exclude: string }) {
  const [first, ...rest] = data.name.split(" ");
  return (
    <main>
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/brand/bolus-range/" className="hover:underline">Bolus range</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">{data.name}</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ark Animal Care
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            {first} <span className="text-primary">{rest.join(" ")}</span>
          </h1>
        </div>
      </section>
      <BolusInfo data={data} />
      <BolusRange exclude={[exclude]} />
      <GetInTouch />
      <TeamCTA />
    </main>
  );
}
