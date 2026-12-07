// src/lib/queries/cookie.ts
// Cookie banner + "Learn more" popup text = the Enfold theme's own settings (WP admin > Enfold > Privacy & Cookies),
// read through the custom WP endpoint /wp-json/ark-headless/v1/cookie-settings. No text is kept in this code:
// if WP is unreachable or Enfold cookie consent is off, getCookieData() returns null and the banner is not shown.
import { cacheLife, cacheTag } from "next/cache";
import { cookieTags } from "@/lib/cacheTags";
import { getSite } from "@/lib/queries/site";
import type { CookieData, CookiePart, CookieSection, CookieSettingsRaw, CookieToggleId } from "@/types/cookie";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

// Cached for a week; clear sooner via /api/revalidate?secret=...&tag=cookies
async function fetchRawCached(): Promise<CookieSettingsRaw> {
  "use cache";
  cacheTag(...cookieTags());
  cacheLife("weeks");

  const res = await fetch(`${WP_URL}/wp-json/ark-headless/v1/cookie-settings`);
  // Throwing keeps a failed fetch out of the cache, so the next request retries
  if (!res.ok) throw new Error(`Cookie settings failed: ${res.status}`);
  return (await res.json()) as CookieSettingsRaw;
}

const decode = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, "&");

const TOGGLES: Record<string, CookieToggleId> = {
  av_privacy_google_tracking: "tracking",
  av_privacy_google_webfonts: "webfonts",
  av_privacy_google_maps: "maps",
  av_privacy_video_embeds: "video",
};

// plain text from Enfold: newlines become line breaks unless it already carries its own html
function textToHtml(text: string): string {
  const t = text.trim().replace(/^(<br\s*\/?>\s*)+|(<br\s*\/?>\s*)+$/gi, "").trim();
  return /<(p|br)\b/i.test(t) ? t.replace(/\n+/g, " ") : t.replace(/\n+/g, "<br><br>");
}

// Enfold shortcodes: the 4 consent ones become switches (rendered by the banner), [av_privacy_link] links to our
// privacy policy page, any other [av_privacy_*] shortcode is dropped.
function toParts(raw: string): CookiePart[] {
  let text = decode(raw).replace(/<script[\s\S]*?<\/script>/gi, "");
  text = text.replace(/\[av_privacy_link\]/g, '<a href="/privacy-policy/">Privacy Policy</a>');
  text = text.replace(/\[(av_privacy_[a-z_]+)\]/g, (m, code: string) => (code in TOGGLES ? m : ""));

  const parts: CookiePart[] = [];
  text.split(/(\[av_privacy_[a-z_]+\])/).forEach((chunk) => {
    const code = chunk.match(/^\[(av_privacy_[a-z_]+)\]$/)?.[1];
    if (code) parts.push({ type: "toggle", id: TOGGLES[code] });
    else if (chunk.trim()) parts.push({ type: "html", html: textToHtml(chunk) });
  });
  return parts;
}

export async function getCookieData(): Promise<CookieData | null> {
  let raw: CookieSettingsRaw;
  try {
    raw = (await getSite()).globals?.cookie ?? (await fetchRawCached());
  } catch {
    return null;
  }
  const m = raw.matches ?? {};

  // the options set that has cookie consent switched on (the live theme: Enfold, or its child theme)
  const prefix = (raw.option_names ?? []).find((n) => m[`${n}.avia.cookie_consent`]);
  if (!prefix) return null;
  const get = (key: string) => (m[`${prefix}.avia.${key}`] ?? "").trim();

  const sections: CookieSection[] = [];
  for (let i = 0; m[`${prefix}.avia.cookie_info_content.${i}.label`] !== undefined; i++) {
    const title = get(`cookie_info_content.${i}.label`);
    if (title) sections.push({ title, parts: toParts(get(`cookie_info_content.${i}.content`)) });
  }

  // the popup's Accept / Hide buttons are Enfold built-ins; their labels exist in the other (child) options set
  const other = (raw.option_names ?? []).find((n) => n !== prefix);
  const otherLabel = (i: number) => (other ? (m[`${other}.avia.msg_bar_buttons.${i}.msg_bar_button_label`] ?? "").trim() : "");

  const barText = get("cookie_content");
  if (!barText) return null;
  return {
    barText: decode(barText),
    okLabel: get("msg_bar_buttons.0.msg_bar_button_label") || "OK",
    learnMoreLabel: get("msg_bar_buttons.1.msg_bar_button_label") || "Learn more",
    modalTitle: get("cookie_info_content_heading"),
    acceptLabel: otherLabel(0) || "Accept settings",
    hideLabel: otherLabel(1) || "Hide notification only",
    sections,
  };
}
