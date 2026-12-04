// src/components/legal/CookieServices.tsx
// "Placed cookies" list for the cookie policy — data copied from the live Cookie Policy (EU) page.
type Cookie = [name: string, expiration: string, fn: string];
type Group = { purpose: string; cookies: Cookie[] };
type Service = {
  name: string;
  category: string;
  usage: string;
  readMore?: string;
  sharing: { text: string; linkText?: string; href?: string; after?: string };
  groups: Group[];
};

const NOT_SHARED = { text: "This data is not shared with third parties." };

const services: Service[] = [
  {
    name: "Google reCAPTCHA",
    category: "Functional",
    usage: "We use Google reCAPTCHA for spam prevention.",
    readMore: "https://cookiedatabase.org/service/google-recaptcha/",
    sharing: { text: "For more information, please read the ", linkText: "Google reCAPTCHA Privacy Statement", href: "https://policies.google.com/privacy", after: "." },
    groups: [
      { purpose: "Functional", cookies: [["_grecaptcha", "6 months", "Provide spam protection"]] },
      { purpose: "Purpose pending investigation", cookies: [["rc::c", "", ""], ["rc::b", "", ""], ["rc::a", "", ""]] },
    ],
  },
  {
    name: "WooCommerce",
    category: "Functional",
    usage: "We use WooCommerce for webshop management.",
    readMore: "https://cookiedatabase.org/service/woocommerce/",
    sharing: NOT_SHARED,
    groups: [
      { purpose: "Functional", cookies: [["wc_cart_hash_*", "session", "Store items in shopping cart"], ["wc_fragments_*", "persistent", ""]] },
    ],
  },
  {
    name: "WordPress",
    category: "Functional",
    usage: "We use WordPress for website development.",
    readMore: "https://cookiedatabase.org/service/wordpress/",
    sharing: NOT_SHARED,
    groups: [
      {
        purpose: "Functional",
        cookies: [
          ["wpEmojiSettingsSupports", "session", "Store browser details"],
          ["wp-settings-*", "persistent", "Store user preferences"],
          ["wp-settings-time-*", "1 year", "Store user preferences"],
          ["wordpress_test_cookie", "session", "Read if cookies can be placed"],
          ["wordpress_logged_in_*", "persistent", "Store logged in users"],
        ],
      },
    ],
  },
  {
    name: "Polylang",
    category: "Functional",
    usage: "We use Polylang for locale management.",
    readMore: "https://cookiedatabase.org/service/polylang/",
    sharing: NOT_SHARED,
    groups: [{ purpose: "Functional", cookies: [["pll_language", "persistent", "Store language settings"]] }],
  },
  {
    name: "Google Analytics",
    category: "Statistics",
    usage: "We use Google Analytics for website statistics.",
    readMore: "https://cookiedatabase.org/service/google-analytics/",
    sharing: { text: "For more information, please read the ", linkText: "Google Analytics Privacy Statement", href: "https://business.safety.google/privacy/", after: "." },
    groups: [
      { purpose: "Statistics", cookies: [["_ga", "2 years", "Store and count pageviews"], ["_ga_*", "1 year", "Store and count pageviews"]] },
    ],
  },
  {
    name: "YouTube",
    category: "Purpose pending investigation",
    usage: "We use YouTube for video display.",
    readMore: "https://cookiedatabase.org/service/youtube/",
    sharing: { text: "For more information, please read the ", linkText: "YouTube Privacy Statement", href: "https://policies.google.com/privacy", after: "." },
    groups: [
      { purpose: "Purpose pending investigation", cookies: [["GPS", "", ""], ["VISITOR_INFO1_LIVE", "", ""], ["YSC", "", ""], ["PREF", "", ""]] },
    ],
  },
  {
    name: "Facebook",
    category: "Purpose pending investigation",
    usage: "We use Facebook for display of recent social posts and/or social share buttons.",
    readMore: "https://cookiedatabase.org/service/facebook/",
    sharing: { text: "For more information, please read the ", linkText: "Facebook Privacy Statement", href: "https://www.facebook.com/policy/cookies", after: "." },
    groups: [
      {
        purpose: "Purpose pending investigation",
        cookies: ["_js_datr", "_fbc", "fbm*", "xs", "wd", "fr", "act", "_fbp", "datr", "c_user", "csm", "sb", "actppresence", "*_fbm_"].map(
          (n): Cookie => [n, "", ""],
        ),
      },
    ],
  },
  {
    name: "Miscellaneous",
    category: "Purpose pending investigation",
    usage: "",
    sharing: { text: "Sharing of data is pending investigation" },
    groups: [
      {
        purpose: "Purpose pending investigation",
        cookies: [
          ["lse-welcome-guide-warned", "", ""],
          ["lse-welcome-guide-completed", "", ""],
          ["debug", "", ""],
          ["lsEditor", "", ""],
          ["bis_data", "", ""],
          ["adobeCleanFontAdded", "", ""],
          ["stackprotect", "", ""],
          ["MCPopupClosed", "", ""],
          ["cmplz_functional", "365 days", ""],
          ["cmplz_statistics", "365 days", ""],
          ["cmplz_preferences", "365 days", ""],
          ["cmplz_marketing", "365 days", ""],
          ["cmplz_user_data", "365 days", ""],
          ["cmplz_consented_services", "365 days", ""],
          ["cmplz_policy_id", "365 days", ""],
          ["wp_consent_marketing", "", ""],
          ["sbjs_migrations", "", ""],
          ["sbjs_current_add", "", ""],
          ["sbjs_first_add", "", ""],
          ["sbjs_current", "", ""],
          ["sbjs_first", "", ""],
          ["sbjs_udata", "", ""],
          ["wp_consent_statistics", "", ""],
          ["wp_consent_statistics-anonymous", "", ""],
          ["wp_consent_preferences", "", ""],
          ["wp_consent_functional", "", ""],
          ["cmplz_banner-status", "365 days", ""],
          ["sbjs_session", "", ""],
          ["scribe_extension_state", "", ""],
          ["wp_lang", "", ""],
          ["iGuider_data-anyTourID", "", ""],
          ["aviaCookieConsent", "", ""],
          ["aviaPrivacyRefuseCookiesHideBar", "", ""],
          ["aviaPrivacyEssentialCookiesEnabled", "", ""],
          ["__stripe_mid", "", ""],
          ["aviaModalPopupState", "", ""],
          ["avia_post_0_1195", "", ""],
          ["__stripe_sid", "", ""],
          ["avia_post_0_1365", "", ""],
          ["wc_iam_settings", "", ""],
          ["tk_ai", "", ""],
          ["tk_qs", "", ""],
          ["aviaenfold713119560", "", ""],
          ["customer-effort-score-exit-page", "", ""],
          ["avia_post_0_1527", "", ""],
          ["avia_post_0_1553", "", ""],
          ["__imt_handshake_page_id", "", ""],
          ["__Host-stackprotect_state", "", ""],
        ],
      },
    ],
  },
];

export default function CookieServices() {
  return (
    <div className="grid gap-3">
      {services.map((s) => (
        <details key={s.name} className="group overflow-hidden rounded-xl border border-border bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-warm px-4 py-3 select-none [&::-webkit-details-marker]:hidden">
            <span className="text-lg font-bold text-ink-dark">{s.name}</span>
            <span className="flex items-center gap-3 text-sm font-normal text-muted">
              {s.category}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-ink-dark transition-transform group-open:rotate-180" aria-hidden>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </summary>

          <div className="grid gap-5 p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="font-bold text-ink-dark">Usage</p>
                <p className="mt-1 text-sm leading-6">
                  {s.usage}
                  {s.readMore && (
                    <>
                      {s.usage ? " " : ""}
                      <a href={s.readMore} target="_blank" rel="noopener noreferrer">Read more about {s.name}</a>
                    </>
                  )}
                </p>
              </div>
              <div>
                <p className="font-bold text-ink-dark">Sharing data</p>
                <p className="mt-1 text-sm leading-6">
                  {s.sharing.text}
                  {s.sharing.href && (
                    <a href={s.sharing.href} target="_blank" rel="noopener noreferrer">{s.sharing.linkText}</a>
                  )}
                  {s.sharing.after}
                </p>
              </div>
            </div>

            {s.groups.map((g) => (
              <div key={g.purpose} className="overflow-hidden rounded-lg border border-border">
                <p className="px-4 py-3 text-sm font-bold text-ink-dark">{g.purpose}</p>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-t border-border text-left text-sm">
                    <thead className="bg-warm text-ink-dark">
                      <tr>
                        <th className="px-4 py-2.5 font-bold">Name</th>
                        <th className="px-4 py-2.5 font-bold">Expiration</th>
                        <th className="px-4 py-2.5 font-bold">Function</th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.cookies.map(([name, exp, fn]) => (
                        <tr key={name} className="border-t border-border">
                          <td className="px-4 py-2.5 break-all">{name}</td>
                          <td className="px-4 py-2.5">{exp}</td>
                          <td className="px-4 py-2.5">{fn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
