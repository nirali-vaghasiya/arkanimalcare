import type { Metadata } from "next";
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Keep in touch | Ark Animal Care",
  description: "Sign up for product news and updates from the Ark team.",
};

// Same Mailchimp list the live site posts to (public form endpoint).
const MAILCHIMP_ACTION =
  "https://fortehealthcare.us19.list-manage.com/subscribe/post?u=6df3094962d722680bd8eb679&id=837da8fefc";
const HONEYPOT = "b_6df3094962d722680bd8eb679_837da8fefc";

const field =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink-dark outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function NewsletterPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Ark news and updates</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ark news and updates
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Keep in{" "}
            <span className="relative inline-block text-primary">
              touch.
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="animate-fade-up mt-4 max-w-xl text-base leading-7 text-muted" style={{ animationDelay: "0.2s" }}>
            Sign up for product news and updates from the Ark team.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-6 shadow-xl shadow-ink/5 sm:p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Subscribe to our newsletter</h2>
          <p className="mt-2 mb-7 text-muted">
            <span className="text-primary">*</span> indicates required
          </p>

          <form action={MAILCHIMP_ACTION} method="post" target="_blank" className="grid gap-5">
            <label className="block text-sm font-semibold text-ink-dark">
              Email Address <span className="text-primary">*</span>
              <input name="EMAIL" type="email" required autoComplete="email" className={field} />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-ink-dark">
                First Name
                <input name="FNAME" type="text" autoComplete="given-name" className={field} />
              </label>
              <label className="block text-sm font-semibold text-ink-dark">
                Last Name
                <input name="LNAME" type="text" autoComplete="family-name" className={field} />
              </label>
            </div>
            <label className="block text-sm font-semibold text-ink-dark">
              Country
              <input name="MMERGE8" type="text" autoComplete="country-name" className={field} />
            </label>

            <fieldset className="rounded-xl bg-warm p-5">
              <legend className="px-1 text-sm font-bold text-ink-dark">Marketing Permissions</legend>
              <p className="text-sm leading-6 text-muted">
                Please select all the ways you would like to hear from Ark Animal Care:
              </p>
              <label className="mt-3 flex items-center gap-3 text-sm font-semibold text-ink-dark">
                <input name="gdpr[121832]" type="checkbox" value="Y" className="h-4 w-4 accent-[#a81010]" />
                Email
              </label>
              <p className="mt-4 text-sm leading-6 text-muted">
                You can unsubscribe at any time by clicking the link in the footer of our emails. For information about
                our privacy practices, please visit our{" "}
                <Link href="/privacy-policy/" className="font-semibold text-primary hover:underline">website</Link>.
              </p>
            </fieldset>

            <p className="text-sm leading-6 text-muted">
              We use Mailchimp as our marketing platform. By clicking below to subscribe, you acknowledge that your
              information will be transferred to Mailchimp for processing.{" "}
              <a href="https://mailchimp.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                Learn more about Mailchimp&rsquo;s privacy practices here.
              </a>
            </p>

            {/* bot trap — must stay empty */}
            <div aria-hidden className="absolute -left-[5000px]">
              <input type="text" name={HONEYPOT} tabIndex={-1} defaultValue="" />
            </div>

            <div>
              <button
                type="submit"
                name="subscribe"
                value="Subscribe"
                className="btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
              >
                Subscribe
                <ArrowIcon />
              </button>
            </div>
          </form>
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
