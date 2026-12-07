// app/contact-us/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { seoToMetadata } from "@/lib/seoMetadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/contact/ContactForm";
import { getContactPage } from "@/lib/queries/contact";
import type { ContactAcf } from "@/types/contact";

const fallback: Metadata = {
  title: "Contact the Ark team | Ark Animal Care",
  description: "Questions about a product or finding a local stockist? We welcome your enquiries.",
};

export const generateMetadata = async () => seoToMetadata((await getContactPage()).seo, fallback);

const phoneIcon = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />;

function buildDetails(acf: ContactAcf) {
  const tel = (s: string) => `tel:${s.replace(/[^+\d]/g, "")}`;
  const rows: { label: string; lines: string[]; html?: string | null; href?: string; icon: React.ReactNode }[] = [
    {
      label: "Address",
      lines: acf.companyName ? [acf.companyName] : [],
      html: acf.address,
      icon: (
        <>
          <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ),
    },
    {
      label: "Phone (Ireland)",
      lines: acf.phoneIreland ? [acf.phoneIreland] : [],
      href: acf.phoneIreland ? tel(acf.phoneIreland) : undefined,
      icon: phoneIcon,
    },
    {
      label: "Phone (UK)",
      lines: acf.phoneUk ? [acf.phoneUk] : [],
      href: acf.phoneUk ? tel(acf.phoneUk) : undefined,
      icon: phoneIcon,
    },
    {
      label: "Email",
      lines: acf.contactEmail ? [acf.contactEmail] : [],
      href: acf.contactEmail ? `mailto:${acf.contactEmail}` : undefined,
      icon: (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </>
      ),
    },
    {
      label: "Company Registration Number",
      lines: acf.companyRegNumber ? [acf.companyRegNumber] : [],
      icon: (
        <>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </>
      ),
    },
  ];
  return rows.filter((r) => r.lines.length > 0 || r.html);
}

export default async function ContactPage() {
  const { acf, seo } = await getContactPage();
  if (!acf) notFound();
  const details = buildDetails(acf);

  return (
    <main>
      <JsonLd seo={seo} />
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">{acf.heroBreadcrumbLabel}</span>
          </nav>
          {acf.heroEyebrow && (
            <span className="animate-fade-up badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {acf.heroEyebrow}
            </span>
          )}
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            {acf.heroHeadingLine1}{" "}
            <span className="relative inline-block text-primary">
              {acf.heroHeadingHighlight}
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          {acf.enquiryHeading && (
            <p className="animate-fade-up mt-4 max-w-xl text-base leading-7 text-muted" style={{ animationDelay: "0.2s" }}>
              {acf.enquiryHeading}
            </p>
          )}
        </div>
      </section>

      {/* Details + form */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:gap-8">
          <div className="grid content-start gap-4">
            {details.map((d) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      {d.icon}
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-wider text-muted uppercase">{d.label}</span>
                    {d.lines.map((l) => (
                      <span key={l} className="mt-0.5 block font-bold text-ink-dark">{l}</span>
                    ))}
                    {d.html && (
                      <span className="mt-0.5 block font-bold text-ink-dark [&_p]:m-0" dangerouslySetInnerHTML={{ __html: d.html }} />
                    )}
                  </span>
                </>
              );
              const cls = "group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition-colors";
              return d.href ? (
                <a key={d.label} href={d.href} className={`${cls} hover:bg-trust`}>{inner}</a>
              ) : (
                <div key={d.label} className={cls}>{inner}</div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-xl shadow-ink/5 sm:p-8 md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Send us mail</h2>
            <p className="mt-2 mb-7 text-muted">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      {acf.mapEmbedUrl && (
        <section className="mx-auto max-w-[1460px] px-4 pb-10 sm:px-6 md:pb-12 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-border shadow-xl shadow-ink/5">
            <iframe
              title="Ark Animal Care Ltd. location map"
              src={acf.mapEmbedUrl}
              className="block h-[320px] w-full border-0 sm:h-[400px] md:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      )}
    </main>
  );
}
