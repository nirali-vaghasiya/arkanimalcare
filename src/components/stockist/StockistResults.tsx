// src/components/stockist/StockistResults.tsx
"use client";

import { useEffect, useRef } from "react";
import type { Stockist } from "@/types/stockist";
import type { Selection } from "@/hooks/useStockistLocator";
import StockistCard from "./StockistCard";

interface Props {
  results: Stockist[];
  selected: Selection | null;
  onSelect: (selection: Selection) => void;
  scrollable: boolean;
}

export default function StockistResults({ results, selected, onSelect, scrollable }: Props) {
  const listRef = useRef<HTMLDivElement>(null);

  // Clicking a pin brings its card into view in the list
  useEffect(() => {
    if (!selected?.fromMap) return;
    listRef.current?.children[selected.index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selected]);

  return (
    <div
      ref={listRef}
      aria-live="polite"
      className={`grid gap-3 ${scrollable ? "min-[900px]:p-2 min-[900px]:max-h-[400px] min-[900px]:overflow-y-auto min-[900px]:overscroll-contain" : ""}`}
    >
      {results.map((s, i) => (
        <StockistCard
          key={s.id}
          stockist={s}
          rank={i + 1}
          selected={selected?.index === i}
          onSelect={() => onSelect({ index: i, pan: true, fromMap: false })}
        />
      ))}
    </div>
  );
}
