// src/components/layout/TeamCTA.tsx
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { getTeamCta } from "@/lib/queries/teamCta";
import { clean, wpPath } from "@/lib/wpLink";

interface TeamCTAProps {
  eyebrow?: string;
  heading?: string;
  text?: string;
}

const phoneIcon = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />;
const mailIcon = (
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </>
);

// global "talk to the team" section — content from the WP options page (ACF group teamCtaAcfHeadless).
// Props still override per page (e.g. product/brand pages); built-in text is the fallback if ACF is empty.
export default async function TeamCTA({ eyebrow, heading, text }: TeamCTAProps) {
  const acf = await getTeamCta();
  eyebrow = eyebrow ?? (clean(acf?.teamCtaEyebrow) || "Talk to the Ark team");
  heading = heading ?? (clean(acf?.teamCtaHeading) || "A real person, when you need advice.");
  text = text ?? (clean(acf?.teamCtaText) || "Questions about a product, a dose, or where to find a stockist? Our team knows the range inside out and is ready to help.");
  const btn1 = acf?.teamCtaButton1?.url ? acf.teamCtaButton1 : null;
  const btn2 = acf?.teamCtaButton2?.url ? acf.teamCtaButton2 : null;
  const phone = clean(acf?.teamCtaPhone) || "+353 45 433552";
  const email = clean(acf?.teamCtaEmail) || "info@arkanimalcare.ie";
  const contacts = [
    { label: clean(acf?.teamCtaPhoneLabel) || "Call us", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}`, icon: phoneIcon },
    { label: clean(acf?.teamCtaEmailLabel) || "Email us", value: email, href: `mailto:${email}`, icon: mailIcon },
  ];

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
                href={wpPath(btn1?.url, "/contact-us/")}
                className="btn-shine group inline-flex h-12 items-center justify-center whitespace-nowrap gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
              >
                {btn1?.title || "Contact the team"}
                <ArrowIcon />
              </Link>
              <Link
                href={wpPath(btn2?.url, "/find-your-nearest-stockist/")}
                className="btn-shine inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-white px-6 text-sm font-semibold text-ink-dark transition-colors hover:bg-[#f2f2f2]"
              >
                {btn2?.title || "Find a stockist"}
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
