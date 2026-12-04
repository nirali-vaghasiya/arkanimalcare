// src/hooks/useSlpLocator.ts
"use client";

import { useCallback, useRef, useState } from "react";
import type { SlpLocation, SlpSearchResponse, SlpSettings } from "@/types/slp";
import type { Selection } from "@/hooks/useStockistLocator";

export function useSlpLocator(settings: SlpSettings) {
  const [results, setResults] = useState<SlpLocation[]>([]);
  const [origin, setOrigin] = useState<SlpSearchResponse["origin"] | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "info" | "error" }>({ text: settings.instructions, type: "info" });
  const [selected, setSelected] = useState<Selection | null>(null);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  const search = useCallback(async (query: string, radius: number) => {
    if (busyRef.current || !query.trim()) return;
    busyRef.current = true;
    setBusy(true);
    try {
      const qs = new URLSearchParams({ q: query.trim(), radius: String(radius) });
      const res = await fetch(`/api/slp/search?${qs}`);
      if (res.status === 404) {
        setResults([]);
        setOrigin(null);
        return setMessage({ text: settings.messageBadAddress, type: "error" });
      }
      if (!res.ok) throw new Error("search failed");

      const data = (await res.json()) as SlpSearchResponse;
      setResults(data.results);
      setOrigin(data.origin);
      setSelected(data.results.length ? { index: 0, pan: true, fromMap: false } : null);
      setMessage(
        data.results.length
          ? { text: `Locations near ${data.origin.label}`, type: "info" }
          : { text: settings.messageNoResults, type: "error" },
      );
    } catch {
      setResults([]);
      setOrigin(null);
      setMessage({ text: "Something went wrong. Please try again.", type: "error" });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [settings.messageBadAddress, settings.messageNoResults]);

  return { results, origin, message, selected, setSelected, busy, search };
}
