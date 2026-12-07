// src/types/cookie.ts
// Enfold consent shortcodes that become on/off switches here
export type CookieToggleId = "tracking" | "webfonts" | "maps" | "video";

export type CookiePart = { type: "html"; html: string } | { type: "toggle"; id: CookieToggleId };

export interface CookieSection {
  title: string;
  parts: CookiePart[]; // text html (trusted editors only) and switches, in the order Enfold has them
}

export interface CookieData {
  barText: string;
  okLabel: string;
  learnMoreLabel: string;
  modalTitle: string;
  acceptLabel: string;
  hideLabel: string;
  sections: CookieSection[];
}

// Response of WP /wp-json/ark-headless/v1/cookie-settings: flat "option.path" -> value
export interface CookieSettingsRaw {
  option_names: string[];
  matches: Record<string, string>;
}
