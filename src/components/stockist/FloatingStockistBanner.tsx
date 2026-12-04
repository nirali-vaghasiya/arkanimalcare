// src/components/stockist/FloatingStockistBanner.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { StockistSettings } from "@/types/stockist";
import ArrowIcon from "@/components/ui/ArrowIcon";

const POSITION: Record<string, string> = {
  "bottom-center": "left-1/2 -translate-x-1/2",
  "bottom-left": "left-4",
  "bottom-right": "right-4",
};

export default function FloatingStockistBanner({ settings }: { settings: StockistSettings | null }) {
  const pathname = usePathname();
  if (!settings?.banner.enabled || !settings.locatorPath) return null;

  const normalize = (p: string) => p.replace(/\/+$/, "");
  const onLocator = normalize(pathname) === normalize(settings.locatorPath);
  const onCheckout = /^\/(cart|checkout)(\/|$)/.test(pathname);
  if ((settings.banner.hideOnLocator && onLocator) || onCheckout) return null;

  const { banner, locatorPath } = settings;
  return (
    // Fixed wrapper is separate because .btn-shine sets position: relative on the link
    <div className={`fixed bottom-4 z-40 max-w-[calc(100vw-2rem)] ${POSITION[banner.position] ?? POSITION["bottom-center"]}`}>
      <Link
        href={locatorPath}
        style={{ backgroundColor: banner.bg, color: banner.color }}
        className="btn-shine group flex items-center gap-3 overflow-hidden rounded-full px-6 py-3 shadow-xl"
      >
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold tracking-wide">{banner.text}</span>
          {banner.subtext && <span className="hidden text-xs opacity-90 sm:block">{banner.subtext}</span>}
        </span>
        <ArrowIcon />
      </Link>
    </div>
  );
}
