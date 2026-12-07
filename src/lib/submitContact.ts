// src/lib/submitContact.ts
import type { ContactPayload, ContactResult } from "@/types/contactForm";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;
// WPForms form "Contact Us Form" on the WP backend
const CONTACT_FORM_ID = 2103;

// Server only: WP (WPForms) saves the entry and sends the mail, Next.js just forwards the fields
export async function submitContact(data: ContactPayload, ip: string): Promise<ContactResult> {
  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/wpforms-submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form_id: CONTACT_FORM_ID, ip, ...data }),
    cache: "no-store",
  });

  if (res.ok) return { ok: true };

  const body = (await res.json().catch(() => null)) as { errors?: { header?: string } } | null;
  return { ok: false, message: body?.errors?.header ?? "Something went wrong. Please try again." };
}
