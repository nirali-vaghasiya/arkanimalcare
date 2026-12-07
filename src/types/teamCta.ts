// src/types/teamCta.ts
import type { WpLink } from "@/types/header";

export interface TeamCtaAcf {
  teamCtaEyebrow: string | null;
  teamCtaHeading: string | null;
  teamCtaText: string | null;
  teamCtaButton1: WpLink | null;
  teamCtaButton2: WpLink | null;
  teamCtaPhoneLabel: string | null;
  teamCtaPhone: string | null;
  teamCtaEmailLabel: string | null;
  teamCtaEmail: string | null;
}
