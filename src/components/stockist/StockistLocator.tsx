// src/components/stockist/StockistLocator.tsx
"use client";

import dynamic from "next/dynamic";
import type { StockistSettings } from "@/types/stockist";
import { useStockistLocator } from "@/hooks/useStockistLocator";
import StockistSearchForm from "./StockistSearchForm";
import StockistResults from "./StockistResults";
import StockistUkBlock from "./StockistUkBlock";
import StockistNotice from "./StockistNotice";
import Skeleton from "@/components/ui/Skeleton";

// Leaflet touches `window`, so it can only load in the browser
const StockistMap = dynamic(() => import("./StockistMap"), {
  ssr: false,
  loading: () => <Skeleton className="h-[360px] w-full rounded-2xl lg:h-[480px]" />,
});

export default function StockistLocator({ settings }: { settings: StockistSettings }) {
  const s = useStockistLocator(settings);
  const statusColor = s.status.type === "error" ? "text-primary" : "text-ink-dark";

  return (
    <div className="space-y-6">
      {settings.introText && <p className="max-w-2xl text-muted">{settings.introText}</p>}

      <div className={`grid gap-8 ${settings.mapEnabled ? "min-[900px]:grid-cols-[minmax(0,480px)_1fr]" : ""}`}>
        <div className="space-y-5">
          <StockistSearchForm busy={s.busy} query={s.query} onQuery={s.setQuery} onSearch={s.search} onLocate={s.locate} />

          <p role="status" aria-live="polite" className={`min-h-6 text-sm font-semibold ${statusColor}`}>{s.status.text}</p>

          <div aria-busy={s.busy} className={s.busy ? "opacity-60 transition-opacity" : "transition-opacity"}>
            <StockistResults results={s.results} selected={s.selected} onSelect={s.setSelected} scrollable={settings.mapEnabled} />
          </div>

          {settings.uk.ready && s.ukVisible && <StockistUkBlock uk={settings.uk} highlight={s.ukHighlight} />}
        </div>

        <div className="flex flex-col gap-5">
          {settings.mapEnabled && (
            <StockistMap
              stockists={s.results}
              selected={s.selected}
              onMarkerClick={(index) => s.setSelected({ index, pan: false, fromMap: true })}
              message={s.mapMessage}
              style={settings.mapStyle}
            />
          )}
          {settings.availability && <StockistNotice text={settings.availability} />}
        </div>
      </div>
    </div>
  );
}
