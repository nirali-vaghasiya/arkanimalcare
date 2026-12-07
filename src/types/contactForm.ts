// src/types/contactForm.ts
export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type ContactResult = { ok: true } | { ok: false; message: string };
