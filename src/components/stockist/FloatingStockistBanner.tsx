// src/components/stockist/FloatingStockistBanner.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { StockistSettings } from "@/types/stockist";
import ArrowIcon from "@/components/ui/ArrowIcon";

const POSITION: Record<string, string> = {
  "bottom-center": "left-1/2 -translate-x-1/2",
  "bottom-left": "left-4",
  "bottom-right": "right-4",
};

const DISMISS_KEY = "ark-stockist-banner-dismissed";
const PIN_ICON = "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z";

export default function FloatingStockistBanner({ settings }: { settings: StockistSettings | null }) {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Slide in after mount, and stay hidden for the rest of the visit once closed
  useEffect(() => {
    setDismissed(sessionStorage.getItem(DISMISS_KEY) === "1");
    const t = window.setTimeout(() => setShown(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  if (!settings?.banner.enabled || !settings.locatorPath || dismissed) return null;

  const normalize = (p: string) => p.replace(/\/+$/, "");
  const onLocator = normalize(pathname) === normalize(settings.locatorPath);
  const onCheckout = /^\/(cart|checkout)(\/|$)/.test(pathname);
  const excluded = settings.banner.excludeIds.split(",").includes(pathname);
  if ((settings.banner.hideOnLocator && onLocator) || onCheckout || excluded) return null;

  const { banner, locatorPath } = settings;
  const close = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  };

  return (
    <div
      className={`fixed bottom-4 z-40 w-[min(28rem,calc(100vw-2rem))] transition-all duration-500 ease-out ${
        POSITION[banner.position] ?? POSITION["bottom-center"]
      } ${shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <div className="flex items-stretch overflow-hidden rounded-2xl bg-ink-dark/95 text-white shadow-[0_18px_44px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur">
        <Link href={locatorPath} className="group flex min-w-0 flex-1 items-center gap-3.5 p-3 transition-colors hover:bg-white/5">
          <span
            style={{ backgroundColor: banner.bg, color: banner.color }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden className="fill-current">
              <path d={PIN_ICON} />
            </svg>
          </span>

          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-sm font-bold tracking-wide">{banner.text}</span>
            {banner.subtext && <span className="mt-0.5 hidden truncate text-xs text-white/70 sm:block">{banner.subtext}</span>}
          </span>

          <span
            style={{ backgroundColor: banner.bg, color: banner.color }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105"
          >
            <ArrowIcon className="h-4 w-4" />
          </span>
        </Link>

        <button
          type="button"
          onClick={close}
          aria-label="Close stockist banner"
          className="flex w-10 shrink-0 cursor-pointer items-center justify-center border-l border-white/10 text-lg leading-none text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
}
