"use client";

// src/components/contact/ContactForm.tsx
// No backend yet: on submit this opens the visitor's mail app with the message pre-filled
// (mailto:info@arkanimalcare.ie). Swap handleSubmit for a real API call when one exists.
import { useState, type FormEvent } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";

const field =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink-dark outline-none transition-colors placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function ContactForm({ toEmail }: { toEmail: string | null }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${toEmail ?? ""}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink-dark">
          Name <span className="text-primary">*</span>
          <input name="name" type="text" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-semibold text-ink-dark">
          E-Mail <span className="text-primary">*</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-ink-dark">
        Subject <span className="text-primary">*</span>
        <input name="subject" type="text" required className={field} />
      </label>
      <label className="block text-sm font-semibold text-ink-dark">
        Message <span className="text-primary">*</span>
        <textarea name="message" required rows={6} className={`${field} resize-y`} />
      </label>
      <label className="flex items-start gap-3 text-sm leading-6 text-muted">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#a81010]" />
        <span>
          I agree to Ark Animal Care Ltd. storing, processing and handling my data in order to respond to my query.{" "}
          <span className="text-primary">*</span>
        </span>
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
        >
          Send message
          <ArrowIcon />
        </button>
        {opened && <p className="text-sm text-muted">Your mail app should open with the message ready to send.</p>}
      </div>
    </form>
  );
}
