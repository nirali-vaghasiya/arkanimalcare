// src/components/newsletter/NewsletterForm.tsx
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";

const MAILCHIMP_ACTION =
  "https://fortehealthcare.us19.list-manage.com/subscribe/post?u=6df3094962d722680bd8eb679&id=837da8fefc";
const HONEYPOT = "b_6df3094962d722680bd8eb679_837da8fefc";

const field =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink-dark outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/15";

interface MailchimpReply {
  result: "success" | "error" | "redirect";
  msg: string;
}

type Status = { kind: "idle" | "pending" } | { kind: "success" | "error"; msg: string };

// Mailchimp blocks cross-origin POST, so (like mc-validate.js on WP) we use its JSONP endpoint
function subscribeJsonp(data: FormData): Promise<MailchimpReply> {
  return new Promise((resolve, reject) => {
    const cb = `mcCb${Date.now()}`;
    const params = new URLSearchParams();
    data.forEach((v, k) => {
      if (typeof v === "string") params.append(k, v);
    });
    params.set("c", cb);

    const script = document.createElement("script");
    const win = window as unknown as Record<string, unknown>;
    // no reply (blocked by adblock / network) must still show an error
    const timer = window.setTimeout(() => {
      done();
      reject(new Error("timeout"));
    }, 15000);
    function done() {
      window.clearTimeout(timer);
      delete win[cb];
      script.remove();
    }
    win[cb] = (reply: MailchimpReply) => {
      done();
      resolve(reply);
    };
    script.onerror = () => {
      done();
      reject(new Error("network"));
    };
    script.src = `${MAILCHIMP_ACTION.replace("/post?", "/post-json?")}&${params.toString()}`;
    document.body.appendChild(script);
  });
}

// Mailchimp error text can contain a link; strip tags so we render plain text only
function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/^\d+\s*-\s*/, "");
}

export default function NewsletterForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "pending" });
    try {
      const reply = await subscribeJsonp(new FormData(form));
      if (reply.result === "redirect") {
        // Mailchimp wants a captcha, which only its own hosted page can show
        form.target = "_blank";
        form.submit();
        setStatus({ kind: "success", msg: "Please complete the verification in the new tab to finish subscribing." });
        return;
      }
      const msg = stripTags(reply.msg);
      setStatus({ kind: reply.result, msg });
      if (reply.result === "success") form.reset();
    } catch (err) {
      console.error("Newsletter subscribe failed", err);
      setStatus({ kind: "error", msg: "Something went wrong. Please try again." });
    }
  }

  const pending = status.kind === "pending";

  return (
    <form action={MAILCHIMP_ACTION} method="post" onSubmit={onSubmit} className="grid gap-5">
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
          <input name="gdpr[121832]" type="checkbox" value="Y" required className="h-4 w-4 accent-primary" />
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
        <a href="https://mailchimp.com/legal/terms" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
          Learn more about Mailchimp&rsquo;s privacy practices here.
        </a>
      </p>

      {/* bot trap — must stay empty */}
      <div aria-hidden className="absolute -left-[5000px]">
        <input type="text" name={HONEYPOT} tabIndex={-1} defaultValue="" />
      </div>

      <div aria-live="polite">
        {(status.kind === "success" || status.kind === "error") && (
          <p className={`rounded-xl px-4 py-3 text-sm font-semibold ${status.kind === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
            {status.msg}
          </p>
        )}
      </div>

      <div>
        <button
          type="submit"
          name="subscribe"
          value="Subscribe"
          disabled={pending}
          className="btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt disabled:opacity-70"
        >
          {pending ? "Subscribing…" : "Subscribe"}
          {!pending && <ArrowIcon />}
        </button>
      </div>
    </form>
  );
}
