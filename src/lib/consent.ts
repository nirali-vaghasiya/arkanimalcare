// src/lib/consent.ts
// Browser-side consent cookies, same names/values as the Enfold theme on WordPress:
//   aviaCookieConsent / aviaPrivacyEssentialCookiesEnabled = "true"   (accepted)
//   aviaPrivacyGoogleTrackingDisabled / GoogleWebfontsDisabled / GoogleMapsDisabled / VideoEmbedsDisabled = "true"  (switched off)
// Client only: every function is a no-op on the server.
import type { CookieToggleId } from "@/types/cookie";

const MAX_AGE = 60 * 60 * 24 * 365; // 1 year

const DISABLED_COOKIE: Record<CookieToggleId, string> = {
  tracking: "aviaPrivacyGoogleTrackingDisabled",
  webfonts: "aviaPrivacyGoogleWebfontsDisabled",
  maps: "aviaPrivacyGoogleMapsDisabled",
  video: "aviaPrivacyVideoEmbedsDisabled",
};

function setCookie(name: string, value: string | null) {
  if (typeof document === "undefined") return;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    value === null
      ? `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure}`
      : `${name}=${value}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
}

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const hit = document.cookie.split("; ").find((c) => c.startsWith(name + "="));
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : null;
}

// floating cookie button stays hidden for 24h after accepting (the cookie itself expires after 24h)
const HIDE_COOKIE = "ark_cookie_btn_hidden";
export function hideButtonFor24h() {
  if (typeof document === "undefined") return;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${HIDE_COOKIE}=1; Path=/; Max-Age=${60 * 60 * 24}; SameSite=Lax${secure}`;
}
export function isButtonHidden(): boolean {
  return getCookie(HIDE_COOKIE) === "1";
}

export function isConsentGiven(): boolean {
  return getCookie("aviaCookieConsent") === "true";
}

// is this service allowed? (false until accepted, and false when the visitor switched it off)
export function isServiceAllowed(id: CookieToggleId): boolean {
  return isConsentGiven() && getCookie(DISABLED_COOKIE[id]) !== "true";
}

export function saveConsent(prefs: Record<CookieToggleId, boolean>) {
  setCookie("aviaCookieConsent", "true");
  setCookie("aviaPrivacyEssentialCookiesEnabled", "true");
  (Object.keys(DISABLED_COOKIE) as CookieToggleId[]).forEach((id) =>
    setCookie(DISABLED_COOKIE[id], prefs[id] ? null : "true"),
  );
  if (typeof window !== "undefined") window.dispatchEvent(new Event("ark-consent-changed"));
}

// read the saved choice back (null = nothing saved yet)
export function readPrefs(): Record<CookieToggleId, boolean> | null {
  if (!isConsentGiven()) return null;
  return {
    tracking: getCookie(DISABLED_COOKIE.tracking) !== "true",
    webfonts: getCookie(DISABLED_COOKIE.webfonts) !== "true",
    maps: getCookie(DISABLED_COOKIE.maps) !== "true",
    video: getCookie(DISABLED_COOKIE.video) !== "true",
  };
}
