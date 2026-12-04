// src/components/slp/SlpLocator.tsx
"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import type { SlpSettings } from "@/types/slp";
import { useSlpLocator } from "@/hooks/useSlpLocator";
import SlpSearchForm from "./SlpSearchForm";
import SlpCard from "./SlpCard";
import Skeleton from "@/components/ui/Skeleton";

const MAP_HEIGHT = "h-[320px] md:h-[480px]";

// Leaflet touches `window`, so it can only load in the browser
const StockistMap = dynamic(() => import("@/components/stockist/StockistMap"), {
  ssr: false,
  loading: () => <Skeleton className={`${MAP_HEIGHT} w-full rounded-2xl`} />,
});

// Same order as the live WP page: form, full-width map, credit line, message, results
export default function SlpLocator({ settings }: { settings: SlpSettings }) {
  const s = useSlpLocator(settings);
  const listRef = useRef<HTMLDivElement>(null);

  // Clicking a pin brings its card into view
  useEffect(() => {
    if (s.selected?.fromMap) listRef.current?.children[s.selected.index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [s.selected]);

  return (
    <div className="space-y-4">
      <SlpSearchForm settings={settings} busy={s.busy} onSearch={s.search} />

      <StockistMap
        stockists={s.results}
        selected={s.selected}
        onMarkerClick={(index) => s.setSelected({ index, pan: false, fromMap: true })}
        message=""
        style="soft"
        center={[settings.map.lat, settings.map.lng]}
        zoom={settings.map.zoom}
        heightClass={MAP_HEIGHT}
      />

      <p className="text-xs text-muted">
        search provided by{" "}
        <a href="https://www.storelocatorplus.com" target="_blank" rel="noopener noreferrer" className="text-primary">
          Store Locator Plus®
        </a>
      </p>

      <p role="status" aria-live="polite" className={`text-sm font-semibold ${s.message.type === "error" ? "text-primary" : "text-muted"}`}>
        {s.message.text}
      </p>
      <div ref={listRef} aria-busy={s.busy} className={`grid gap-3 transition-opacity md:grid-cols-2 ${s.busy ? "opacity-60" : ""}`}>
        {s.results.map((l, i) => (
          <SlpCard
            key={l.id}
            location={l}
            rank={i + 1}
            selected={s.selected?.index === i}
            settings={settings}
            onSelect={() => s.setSelected({ index: i, pan: true, fromMap: false })}
          />
        ))}
      </div>
    </div>
  );
}
