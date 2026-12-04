// src/components/layout/TeamCTA.tsx
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface TeamCTAProps {
  eyebrow?: string;
  heading?: string;
  text?: string;
}

const contacts = [
  {
    label: "Call us",
    value: "+353 45 433552",
    href: "tel:+35345433552",
    icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  },
  {
    label: "Email us",
    value: "info@arkanimalcare.ie",
    href: "mailto:info@arkanimalcare.ie",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
];

// global "talk to the team" section — rendered once in app/layout.tsx, shown on every page
export default function TeamCTA({
  eyebrow = "Talk to the Ark team",
  heading = "A real person, when you need advice.",
  text = "Questions about a product, a dose, or where to find a stockist? Our team knows the range inside out and is ready to help.",
}: TeamCTAProps) {
  return (
    <section className="mx-auto w-full max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="relative overflow-hidden rounded-[28px] bg-dark text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
        {/* soft light + red glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at top right, rgba(255,255,255,0.08), transparent 55%)",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute -right-16 -bottom-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />

        <div className="relative grid grid-cols-1 gap-8 p-5 min-[380px]:p-6 sm:gap-10 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14 md:p-12 lg:p-14">
          <div>
            <span className="badge-eyebrow-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b6b]" />
              {eyebrow}
            </span>
            <h2 className="mt-5 max-w-xl text-2xl min-[380px]:text-3xl leading-[1.1] font-extrabold tracking-tight md:text-[2.6rem]">{heading}</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/70">{text}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact-us/"
                className="btn-shine group inline-flex h-12 items-center justify-center whitespace-nowrap gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
              >
                Contact the team
                <ArrowIcon />
              </Link>
              <Link
                href="/find-your-nearest-stockist/"
                className="btn-shine inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-white px-6 text-sm font-semibold text-ink-dark transition-colors hover:bg-[#f2f2f2]"
              >
                Find a stockist
              </Link>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-4">
            {contacts.map((c) => (
              <li key={c.label} className="min-w-0">
                <a
                  href={c.href}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 min-[380px]:gap-4 min-[380px]:p-5 shadow-lg shadow-black/20 backdrop-blur transition-colors hover:bg-white/10"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#d62027] to-primary-alt text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      {c.icon}
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase">{c.label}</span>
                    <span className="block text-base font-bold break-all min-[380px]:text-lg">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
