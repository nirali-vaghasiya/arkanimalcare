"use client";

// src/components/contact/ContactForm.tsx
import { useState, type FormEvent, type ReactNode } from "react";
import ArrowIcon from "@/components/ui/ArrowIcon";
import Spinner from "@/components/ui/Spinner";
import type { ContactResult } from "@/types/contactForm";

const field =
  "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-dark outline-none transition-colors placeholder:text-muted/60 focus:ring-2";
const ok = "border-border focus:border-primary focus:ring-primary/15";
const bad = "border-primary focus:border-primary focus:ring-primary/15";

type Status = { state: "idle" | "sending" } | { state: "done" } | { state: "error"; message: string };
type Errors = Partial<Record<"name" | "email" | "subject" | "message" | "consent", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(d: FormData): Errors {
  const e: Errors = {};
  if (!String(d.get("name") ?? "").trim()) e.name = "Please enter your name.";
  const email = String(d.get("email") ?? "").trim();
  if (!email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email)) e.email = "Please enter a valid email address.";
  if (!String(d.get("subject") ?? "").trim()) e.subject = "Please enter a subject.";
  if (!String(d.get("message") ?? "").trim()) e.message = "Please enter your message.";
  if (d.get("consent") !== "on") e.consent = "Please tick the box to agree.";
  return e;
}

function Err({ id, text }: { id: string; text?: string }) {
  return text ? (
    <span id={id} role="alert" className="mt-1.5 block text-xs font-semibold text-primary">
      {text}
    </span>
  ) : null;
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-ink-dark">
      {label} <span className="text-primary">*</span>
      {children}
      <Err id={`${id}-error`} text={error} />
    </label>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  // Clears one field's error as soon as the visitor edits it
  function clear(name: keyof Errors) {
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);

    const found = validate(d);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ state: "idle" });
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: d.get("name"),
          email: d.get("email"),
          subject: d.get("subject"),
          message: d.get("message"),
          consent: true,
          website: d.get("website"),
        }),
      });
      const result = (await res.json()) as ContactResult;
      if (result.ok) {
        form.reset();
        setStatus({ state: "done" });
      } else {
        setStatus({ state: "error", message: result.message });
      }
    } catch {
      setStatus({ state: "error", message: "Could not send your message. Please try again." });
    }
  }

  const sending = status.state === "sending";
  const cls = (n: keyof Errors) => `${field} ${errors[n] ? bad : ok}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={errors.name}>
          <input name="name" type="text" autoComplete="name" onChange={() => clear("name")} aria-invalid={!!errors.name} className={cls("name")} />
        </Field>
        <Field label="E-Mail" id="email" error={errors.email}>
          <input name="email" type="email" autoComplete="email" onChange={() => clear("email")} aria-invalid={!!errors.email} className={cls("email")} />
        </Field>
      </div>
      <Field label="Subject" id="subject" error={errors.subject}>
        <input name="subject" type="text" onChange={() => clear("subject")} aria-invalid={!!errors.subject} className={cls("subject")} />
      </Field>
      <Field label="Message" id="message" error={errors.message}>
        <textarea name="message" rows={6} onChange={() => clear("message")} aria-invalid={!!errors.message} className={`${cls("message")} resize-y`} />
      </Field>
      {/* Honeypot: hidden from people, bots fill it */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div>
        <label className="flex items-start gap-3 text-sm leading-6 text-muted">
          <input name="consent" type="checkbox" onChange={() => clear("consent")} aria-invalid={!!errors.consent} className="mt-1 h-4 w-4 shrink-0 accent-[#a81010]" />
          <span>
            I agree to Ark Animal Care Ltd. storing, processing and handling my data in order to respond to my query.{" "}
            <span className="text-primary">*</span>
          </span>
        </label>
        <Err id="consent-error" text={errors.consent} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt disabled:cursor-not-allowed disabled:opacity-70"
        >
          {sending ? "Sending…" : "Send message"}
          {sending ? <Spinner /> : <ArrowIcon />}
        </button>
        <div role="status" aria-live="polite">
          {status.state === "done" && (
            <p className="text-sm font-semibold text-green-700">Thanks! Your message has been sent. We will get back to you soon.</p>
          )}
          {status.state === "error" && <p className="text-sm font-semibold text-primary">{status.message}</p>}
        </div>
      </div>
    </form>
  );
}
