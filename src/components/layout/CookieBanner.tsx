// src/components/layout/CookieBanner.tsx
"use client";

// Floating cookie button (bottom-right). Click opens the small notice; "Learn more" opens the full
// "Cookie and Privacy Settings" popup (tabs). All text comes from the Enfold theme settings via getCookieData().
// "OK" / "Accept settings" are remembered in localStorage (green tick on the button).
import { useEffect, useState } from "react";
import type { CookieData, CookieToggleId } from "@/types/cookie";
import { hideButtonFor24h, isButtonHidden, readPrefs, saveConsent } from "@/lib/consent";

const KEY = "ark-cookie-notice-accepted";
const PREFS_KEY = "ark-cookie-preferences";

// the switch captions are Enfold built-ins (not editable in its settings)
const TOGGLE_LABELS: Record<CookieToggleId, string> = {
  tracking: "Click to enable/disable Google Analytics tracking.",
  webfonts: "Click to enable/disable Google Webfonts.",
  maps: "Click to enable/disable Google Maps.",
  video: "Click to enable/disable video embeds.",
};

type Prefs = Record<CookieToggleId, boolean>;
const DEFAULT_PREFS: Prefs = { tracking: true, webfonts: true, maps: true, video: true };

export default function CookieBanner({ data }: { data: CookieData | null }) {
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(false);
  const [tab, setTab] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [hidden, setHidden] = useState(false); // floating button hidden for 24h after accepting

  useEffect(() => {
    setHidden(isButtonHidden());
    // the cookie (same as WordPress/Enfold) is the source of truth; localStorage is only a fallback
    const fromCookie = readPrefs();
    if (fromCookie) {
      setAccepted(true);
      setPrefs(fromCookie);
      return;
    }
    try {
      setAccepted(localStorage.getItem(KEY) === "1");
      const saved = localStorage.getItem(PREFS_KEY);
      if (saved) setPrefs({ ...DEFAULT_PREFS, ...(JSON.parse(saved) as Partial<Prefs>) });
    } catch {
      // storage blocked: treated as not accepted
    }
  }, []);

  // Esc closes the popup first, then the notice; page scroll is locked while the popup is open
  useEffect(() => {
    if (!open && !modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (modal) setModal(false);
      else setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    if (modal) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, modal]);

  function accept() {
    saveConsent(prefs);
    hideButtonFor24h();
    setHidden(true);
    try {
      localStorage.setItem(KEY, "1");
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
    setAccepted(true);
    setOpen(false);
    setModal(false);
  }

  function openModal() {
    setTab(0);
    setOpen(false);
    setModal(true);
  }

  // no Enfold cookie data (WP down or cookie consent switched off in Enfold): no banner
  if (!data) return null;
  const section = data.sections[tab] ?? data.sections[0];

  return (
    <>
      <div className={`fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 ${hidden ? "hidden" : ""}`}>
        {/* small notice */}
        <div
          id="cookie-notice"
          role="dialog"
          aria-label="Cookie notice"
          aria-hidden={!open}
          className={`w-[min(22rem,calc(100vw-2rem))] origin-bottom-right transition-all duration-300 ease-out ${
            open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0"
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl bg-ink-dark/95 p-5 text-white shadow-[0_18px_44px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur">
            <div aria-hidden className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-primary/30 blur-2xl" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close cookie notice"
              tabIndex={open ? 0 : -1}
              className="group absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/70 ring-1 ring-white/15 transition-all duration-200 hover:bg-primary hover:text-white hover:ring-primary focus-visible:bg-primary focus-visible:text-white focus-visible:outline-none"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <p className="relative pr-8 text-sm leading-6 text-white/80">{data.barText}</p>
            <div className="relative mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={accept}
                tabIndex={open ? 0 : -1}
                className="btn-shine inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
              >
                {data.okLabel}
              </button>
              <button
                type="button"
                onClick={openModal}
                tabIndex={open ? 0 : -1}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {data.learnMoreLabel}
              </button>
            </div>
          </div>
        </div>

        {/* single floating button */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Cookie settings"
          aria-expanded={open}
          aria-controls="cookie-notice"
          className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-[#d62027] to-primary-alt text-white shadow-lg shadow-black/30 ring-1 ring-white/20 transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
            <path d="M21 12.5A9 9 0 1111.5 3a4 4 0 004.5 4 4 4 0 005 5.5z" />
            <circle cx="9" cy="11" r="0.9" fill="currentColor" />
            <circle cx="14" cy="15" r="0.9" fill="currentColor" />
            <circle cx="8.5" cy="15.5" r="0.9" fill="currentColor" />
          </svg>
          {accepted && (
            <span aria-hidden className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] leading-none text-white ring-2 ring-white">
              ✓
            </span>
          )}
        </button>
      </div>

      {/* "Learn more" popup */}
      {modal && section && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button type="button" aria-label="Close cookie settings" onClick={() => setModal(false)} className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-[2px]" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={data.modalTitle}
            className="animate-fade-up relative flex max-h-[min(40rem,calc(100vh-2rem))] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
              <h2 className="text-lg font-bold tracking-tight text-ink-dark sm:text-xl">{data.modalTitle}</h2>
              <button
                type="button"
                onClick={() => setModal(false)}
                aria-label="Close cookie settings"
                className="group flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink-dark/5 text-ink-dark/70 transition-all duration-200 hover:bg-primary hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <div role="tablist" aria-label="Cookie categories" className="flex shrink-0 gap-1 overflow-x-auto border-b border-border bg-warm/50 p-2 md:w-60 md:flex-col md:overflow-y-auto md:border-r md:border-b-0 md:p-3">
                {data.sections.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={i === tab}
                    onClick={() => setTab(i)}
                    className={`cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm font-semibold whitespace-nowrap transition-colors md:whitespace-normal ${
                      i === tab ? "bg-primary text-white" : "text-ink-dark hover:bg-primary/10"
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <div role="tabpanel" className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                <h3 className="text-base font-bold text-ink-dark">{section.title}</h3>
                <div className="mt-3 space-y-3 leading-7 text-muted [&_a]:font-semibold [&_a]:text-primary hover:[&_a]:underline [&_li]:pl-1 [&_ul]:list-disc [&_ul]:pl-5">
                  {section.parts.map((p, i) =>
                    p.type === "html" ? (
                      // html from the Enfold option text (trusted editors only)
                      <div key={i} dangerouslySetInnerHTML={{ __html: p.html }} />
                    ) : (
                      <label key={i} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-warm/50 px-4 py-3 text-sm text-ink-dark">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={prefs[p.id]}
                          aria-label={TOGGLE_LABELS[p.id]}
                          onClick={() => setPrefs((s) => ({ ...s, [p.id]: !s[p.id] }))}
                          className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${prefs[p.id] ? "bg-primary" : "bg-ink-dark/25"}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${prefs[p.id] ? "translate-x-5" : ""}`} />
                        </button>
                        <span>{TOGGLE_LABELS[p.id]}</span>
                      </label>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-border px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={accept}
                className="btn-shine inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
              >
                {data.acceptLabel}
              </button>
              <button
                type="button"
                onClick={() => setModal(false)}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-ink-dark transition-colors hover:bg-[#f2f2f2]"
              >
                {data.hideLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
