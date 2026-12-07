import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";
import SectionNav from "@/components/ui/SectionNav";
import CookieServices from "@/components/legal/CookieServices";

const fallback: Metadata = {
  title: "Cookie policy (EU) | Ark Animal Care",
  description: "How Ark Animal Care uses cookies and similar technologies on its website (EEA and Switzerland).",
};

export const generateMetadata = () => pageSeo("/cookie-policy-eu/", fallback);

const SITE = "https://arkanimalcare.getkgkrunch.com";

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <p>
        Our website, <a href={SITE}>{SITE}</a> (hereinafter: &quot;the website&quot;) uses cookies and other related
        technologies (for convenience all technologies are referred to as &quot;cookies&quot;). Cookies are also placed by
        third parties we have engaged. In the document below we inform you about the use of cookies on our website.
      </p>
    ),
  },
  {
    id: "what-are-cookies",
    title: "What are cookies?",
    body: (
      <p>
        A cookie is a small simple file that is sent along with pages of this website and stored by your browser on the
        hard drive of your computer or another device. The information stored therein may be returned to our servers or
        to the servers of the relevant third parties during a subsequent visit.
      </p>
    ),
  },
  {
    id: "what-are-scripts",
    title: "What are scripts?",
    body: (
      <p>
        A script is a piece of program code that is used to make our website function properly and interactively. This
        code is executed on our server or on your device.
      </p>
    ),
  },
  {
    id: "web-beacon",
    title: "What is a web beacon?",
    body: (
      <p>
        A web beacon (or a pixel tag) is a small, invisible piece of text or image on a website that is used to monitor
        traffic on a website. In order to do this, various data about you is stored using web beacons.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <h3>5.1 Technical or functional cookies</h3>
        <p>
          Some cookies ensure that certain parts of the website work properly and that your user preferences remain
          known. By placing functional cookies, we make it easier for you to visit our website. This way, you do not
          need to repeatedly enter the same information when visiting our website and, for example, the items remain in
          your shopping cart until you have paid. We may place these cookies without your consent.
        </p>
        <h3>5.2 Statistics cookies</h3>
        <p>
          We use statistics cookies to optimise the website experience for our users. With these statistics cookies we
          get insights in the usage of our website. We ask your permission to place statistics cookies.
        </p>
        <h3>5.3 Marketing/Tracking cookies</h3>
        <p>
          Marketing/Tracking cookies are cookies or any other form of local storage, used to create user profiles to
          display advertising or to track the user on this website or across several websites for similar marketing
          purposes.
        </p>
        <h3>5.4 Social media</h3>
        <p>
          On our website, we have included content from Facebook to promote web pages (e.g. “like”, “pin”) or share
          (e.g. “tweet”) on social networks like Facebook. This content is embedded with code derived from Facebook and
          places cookies. This content might store and process certain information for personalised advertising.
        </p>
        <p>
          Please read the privacy statement of these social networks (which can change regularly) to read what they do
          with your (personal) data which they process using these cookies. The data that is retrieved is anonymised as
          much as possible. Facebook is located in the United States.
        </p>
      </>
    ),
  },
  {
    id: "placed-cookies",
    title: "Placed cookies",
    body: <CookieServices />,
  },
  {
    id: "consent",
    title: "Consent",
    body: (
      <p>
        When you visit our website for the first time, we will show you a pop-up with an explanation about cookies. As
        soon as you click on &quot;Save preferences&quot;, you consent to us using the categories of cookies and plug-ins
        you selected in the pop-up, as described in this Cookie Policy. You can disable the use of cookies via your
        browser, but please note that our website may no longer work properly.
      </p>
    ),
  },
  {
    id: "enable-disable",
    title: "Enabling/disabling and deleting cookies",
    body: (
      <>
        <p>
          You can use your internet browser to automatically or manually delete cookies. You can also specify that
          certain cookies may not be placed. Another option is to change the settings of your internet browser so that
          you receive a message each time a cookie is placed. For more information about these options, please refer to
          the instructions in the Help section of your browser.
        </p>
        <p>
          Please note that our website may not work properly if all cookies are disabled. If you do delete the cookies
          in your browser, they will be placed again after your consent when you visit our website again.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights with respect to personal data",
    body: (
      <>
        <p>You have the following rights with respect to your personal data:</p>
        <ul>
          <li>You have the right to know why your personal data is needed, what will happen to it, and how long it will be retained for.</li>
          <li>Right of access: You have the right to access your personal data that is known to us.</li>
          <li>Right to rectification: you have the right to supplement, correct, have deleted or blocked your personal data whenever you wish.</li>
          <li>If you give us your consent to process your data, you have the right to revoke that consent and to have your personal data deleted.</li>
          <li>Right to transfer your data: you have the right to request all your personal data from the controller and transfer it in its entirety to another controller.</li>
          <li>Right to object: you may object to the processing of your data. We comply with this, unless there are justified grounds for processing.</li>
        </ul>
        <p>
          To exercise these rights, please contact us. Please refer to the contact details at the bottom of this Cookie
          Policy. If you have a complaint about how we handle your data, we would like to hear from you, but you also
          have the right to submit a complaint to the supervisory authority (the Data Protection Authority).
        </p>
      </>
    ),
  },
  {
    id: "contact-details",
    title: "Contact details",
    body: (
      <>
        <p>
          For questions and/or comments about our Cookie Policy and this statement, please contact us by using the
          following contact details:
        </p>
        <address className="not-italic leading-7">
          Ark Animal Care Ltd
          <br />
          Newbridge Industrial Estate, Newbridge, Co. Kildare. W12 YF63
          <br />
          Ireland
          <br />
          Website: <a href={SITE}>{SITE}</a>
          <br />
          Email: <a href="mailto:info@arkanimalcare.ie">info@arkanimalcare.ie</a>
          <br />
          Phone number: <a href="tel:+35345433552">+353 45 433552</a>
        </address>
        <p>
          This Cookie Policy was synchronised with{" "}
          <a href="https://cookiedatabase.org/" target="_blank" rel="noopener noreferrer">cookiedatabase.org</a> on June 9, 2026.
        </p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <main>
      <PageJsonLd uri="/cookie-policy-eu/" />
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Your preferences</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Your preferences
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Cookie{" "}
            <span className="relative inline-block text-primary">
              policy (EU).
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </div>
      </section>

      {/* Policy */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          {/* contents */}
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <div className="rounded-2xl border border-border bg-white p-5 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
              <SectionNav items={sections.map(({ id, title }) => ({ id, title }))} />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="rounded-2xl bg-warm p-6 sm:p-8">
              <p className="leading-7 text-muted italic">
                This Cookie Policy was last updated on May 20, 2025 and applies to citizens and legal permanent residents
                of the European Economic Area and Switzerland.
              </p>
            </div>

            <div className="mt-8 grid gap-10">
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className="scroll-mt-40">
                  <h2 className="flex gap-3 text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">
                    <span className="text-primary">{i + 1}.</span>
                    {s.title}
                  </h2>
                  <div className="mt-4 grid gap-4 leading-7 text-muted [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline [&_h3]:mt-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-ink-dark [&_li]:pl-1 [&_ul:not(.not-prose)]:list-disc [&_ul:not(.not-prose)]:space-y-1.5 [&_ul:not(.not-prose)]:pl-6">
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
