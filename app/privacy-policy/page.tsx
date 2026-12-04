import type { Metadata } from "next";
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";
import SectionNav from "@/components/ui/SectionNav";

export const metadata: Metadata = {
  title: "Privacy policy | Ark Animal Care",
  description: "How Ark Animal Care Ltd collects, uses and protects the personal data you give us.",
};

const EMAIL = "info@arkanimalcare.ie";

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "information-collected",
    title: "Types of information collected",
    body: (
      <>
        <p>
          <strong className="text-ink-dark">Personal data:</strong> This is data that identifies you or can be used to identify or contact you and may include your name, address, email address, telephone number and billing and credit card, CV information. Such information is only collected from you if you voluntarily submit it to us.
        </p>
        <p>
          <strong className="text-ink-dark">Non-personal data:</strong> Like most websites, we gather statistical and other analytical information collected on an aggregate basis of all visitors to our website. This Non-Personal Data comprises information that cannot be used to identify or contact you. This information is used by Ark Animal Care Ltd for research purposes only.
        </p>
      </>
    ),
  },
  {
    id: "purpose",
    title: "Purpose for which we hold your information",
    body: (
      <>
        <p>We may use your personal data to:</p>
        <p>Personal data provided may be used by Ark Animal Care Ltd for the following purposes:</p>
        <ul>
          <li>To provide you with the goods or services you have ordered.</li>
          <li>To contact you if required in relation to your order or to respond to any communications you may have.</li>
          <li>Inform you of upcoming events, special offers and new products we feel that may be of interest to you.</li>
        </ul>
        <p>
         You may unsubscribe from our promotional contact list at any time by replying to a promotional e-mail with the word “unsubscribe” or by contacting <a href={`mailto:${EMAIL}?subject=UNSUBSCRIBE`}>{EMAIL}</a> with the word UNSUBSCRIBE in the subject line. Please note you may still receive emails regarding orders that you place or other legitimate business interests.
        </p>
        <p>
          We use the Non-Personal Data gathered from visitors to our website in an aggregate form to get a better understanding of where our visitors come from and to help us better design and organise our website to provide you with an enhanced customer experience.
        </p>
      </>
    ),
  },
  {
    id: "advertising",
    title: "Interest-based online advertising and Google Analytics",
    body: (
      <>
        <p>
          This site may use targeted, remarketing or behavioural advertising, and Google Analytics. Google Analytics third-party audience data (such as age, gender and interests) helps us understand our customers. Third-party companies may use cookies and web beacons to target ads and measure how well they perform.
        </p>
        <p>
          You can opt out of ad networks at{" "}
          <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>, and
          manage your Google Display Network preferences at{" "}
          <a href="http://www.google.com/ads/preferences/" target="_blank" rel="noopener noreferrer">google.com/ads/preferences</a>.
          These settings apply to one browser at a time, and those pages are not run by us, so we cannot opt you out
          on your behalf.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use the information we collect",
    body: (
      <>
        <p>We may use the information we collect to:</p>
        <ul>
          <li>process transactions and provide our products and services;</li>
          <li>identify your preferences and improve our products and service;</li>
          <li>carry out customer research;</li>
          <li>tell you about products and promotions;</li>
          <li>provide customer support and manage online accounts;</li>
          <li>run loyalty and rewards programmes, promotions and contests;</li>
          <li>verify identity, prevent fraud and comply with the law;</li>
          <li>carry out market research.</li>
        </ul>
        <p>
          Some information is collected automatically, for example to customise your visit, deliver targeted content and ads, measure how effective ads are, diagnose technical problems and analyse clickstream data. We may add publicly available demographic data to what you give us.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>
          Cookies are small pieces of text that your browser stores at a server’s request. We use them to deliver content that interests you and to remember your preferences. They are not available to third parties, and the site still works if you turn cookies off. Third-party plugins on the site may also use cookies.
        </p>
      </>
    ),
  },
  {
    id: "disclosure",
    title: "Disclosure of information",
    body: (
      <p>
        It is our policy not to disclose your personal information to third parties. We manage your data securely, and it is used only by Ark Animal Care Ltd or by service providers, such as payment processors, so that we can provide our services to you.
      </p>
    ),
  },
  {
    id: "updating",
    title: "Updating, verifying and deleting personal data",
    body: (
      <p>
        Please tell us if your details change. We will update or delete your personal data as our data protection obligations require. Contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to our privacy policy",
    body: <p>If we change this policy, we will post the changes on this website.</p>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Privacy policy</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Your information
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Privacy{" "}
            <span className="relative inline-block text-primary">
              policy.
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="animate-fade-up mt-4 max-w-xl text-base leading-7 text-muted" style={{ animationDelay: "0.2s" }}>
            How we collect, use and protect the personal data you give us.
          </p>
        </div>
      </section>

      {/* Policy */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          {/* contents */}
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
              <SectionNav items={sections.map(({ id, title }) => ({ id, title }))} />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="rounded-2xl bg-warm p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Company registration details</p>
              <p className="mt-2 font-bold text-ink-dark">Ark Animal Care Ltd</p>
              <p className="text-muted">
                Registered office: Newbridge Industrial Estate, Newbridge, Co. Kildare, W12 YF63, Ireland.
              </p>
              <p className="mt-4 leading-7 text-muted">
                Ark Animal Care Ltd respects your privacy and complies with the Data Protection Acts 1988 and 2002.
                This policy explains how we handle the personal data you provide to us.
              </p>
            </div>

            <div className="mt-8 grid gap-10">
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className="scroll-mt-40">
                  <h2 className="flex gap-3 text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">
                    <span className="text-primary">{i + 1}.</span>
                    {s.title}
                  </h2>
                  <div className="mt-4 grid gap-4 leading-7 text-muted [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
                    {s.body}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
