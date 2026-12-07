// app/api/contact/route.ts
import { NextResponse, type NextRequest } from "next/server";
import { submitContact } from "@/lib/submitContact";
import type { ContactPayload } from "@/types/contactForm";

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(req: NextRequest) {
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const data: ContactPayload = {
    name: str(raw?.name),
    email: str(raw?.email),
    subject: str(raw?.subject),
    message: str(raw?.message),
    consent: raw?.consent === true,
  };

  // Hidden field bots fill in; pretend success so they stop
  if (str(raw?.website)) return NextResponse.json({ ok: true });

  if (!data.name || !data.email || !data.subject || !data.message || !data.consent) {
    return NextResponse.json({ ok: false, message: "Please fill all required fields." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";

  try {
    const result = await submitContact(data, ip);
    return NextResponse.json(result, { status: result.ok ? 200 : 422 });
  } catch {
    return NextResponse.json({ ok: false, message: "Could not reach the server. Please try again." }, { status: 502 });
  }
}
