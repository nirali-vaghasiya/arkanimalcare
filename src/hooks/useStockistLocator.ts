// src/hooks/useStockistLocator.ts
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { NearestError, NearestResponse, Stockist, StockistSettings } from "@/types/stockist";
import { MSG, looksUk } from "@/lib/stockistMessages";

export interface Selection {
  index: number;
  pan: boolean;
  fromMap: boolean;
}

// Some browsers fire the geolocation error and still deliver a position — wait before showing the error
const GEO_GRACE_MS = 3000;

export function useStockistLocator(settings: StockistSettings) {
  const [results, setResults] = useState<Stockist[]>([]);
  const [status, setStatus] = useState<{ text: string; type: "info" | "error" | "" }>({ text: "", type: "" });
  const [mapMessage, setMapMessage] = useState<string>(MSG.mapEmpty);
  const [selected, setSelected] = useState<Selection | null>(null);
  const [ukVisible, setUkVisible] = useState(settings.ukDisplay === "always");
  const [ukHighlight, setUkHighlight] = useState(false);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const busyRef = useRef(false);
  const geoTimer = useRef<number | null>(null);
  const geoDone = useRef(false);

  const clearGeoTimer = () => {
    if (geoTimer.current) window.clearTimeout(geoTimer.current);
    geoTimer.current = null;
  };

  const render = useCallback((body: NearestResponse) => {
    setUkHighlight(false);
    if (body.uk) {
      setResults([]);
      setMapMessage(MSG.mapUk);
      if (settings.uk.ready) {
        setStatus({ text: "", type: "" });
        setUkVisible(true);
        setUkHighlight(true);
      } else {
        setStatus({ text: body.message || MSG.noResults, type: "info" });
      }
      return;
    }
    if (!body.results?.length) {
      setResults([]);
      setStatus({ text: body.query_type === "featured" ? "" : MSG.noResults, type: body.query_type === "featured" ? "" : "error" });
      setMapMessage(body.query_type === "featured" ? MSG.mapEmpty : MSG.mapNone);
      return;
    }
    setResults(body.results);
    setMapMessage("");
    if (body.query_type === "featured") {
      setStatus({ text: MSG.allListed(body.results.length), type: "info" });
      setSelected(null);
    } else {
      setStatus({ text: MSG.resultsNear(body.origin?.label ?? ""), type: "info" });
      setSelected({ index: 0, pan: true, fromMap: false });
    }
  }, [settings.uk.ready]);

  const run = useCallback(async (params: Record<string, string>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    try {
      const qs = new URLSearchParams({ limit: String(settings.resultsCount), ...params });
      const res = await fetch(`/api/stockists/nearest?${qs}`);
      const body = (await res.json()) as NearestResponse | NearestError;
      if (!res.ok) {
        setResults([]);
        setStatus({ text: (body as NearestError).message || MSG.genericError, type: "error" });
        setMapMessage(MSG.mapNone);
        return;
      }
      render(body as NearestResponse);
    } catch {
      setResults([]);
      setStatus({ text: MSG.genericError, type: "error" });
      setMapMessage(MSG.mapNone);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [render, settings.resultsCount]);

  const search = useCallback((q: string) => {
    if (!q.trim()) return setStatus({ text: MSG.noQuery, type: "error" });
    clearGeoTimer();
    setStatus({ text: MSG.searching, type: "info" });
    void run({ q: q.trim() });
  }, [run]);

  const locate = useCallback(() => {
    if (!navigator.geolocation) return setStatus({ text: MSG.unsupported, type: "error" });
    setStatus({ text: MSG.locating, type: "info" });
    clearGeoTimer();
    geoDone.current = false;
    navigator.geolocation.getCurrentPosition(
      (p) => {
        geoDone.current = true;
        clearGeoTimer();
        setStatus({ text: MSG.searching, type: "info" });
        void run({ lat: String(p.coords.latitude), lng: String(p.coords.longitude) });
      },
      (err) => {
        // Code 1 also covers blocked-by-OS and insecure origins, so only blame https when that is true
        let text: string = MSG.unavailable;
        if (err.code === 1) text = window.isSecureContext === false ? MSG.insecure : MSG.denied;
        clearGeoTimer();
        geoTimer.current = window.setTimeout(() => {
          geoTimer.current = null;
          if (!geoDone.current) setStatus({ text, type: "error" });
        }, GEO_GRACE_MS);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, [run]);

  // Deep link /find-your-nearest-stockist?kg_q=Tullamore, otherwise the pre-search list
  useEffect(() => {
    if (settings.ukDisplay === "auto" && looksUk()) setUkVisible(true);
    const preset = new URLSearchParams(window.location.search).get("kg_q");
    if (preset) {
      setQuery(preset);
      setStatus({ text: MSG.searching, type: "info" });
      void run({ q: preset });
    } else if (settings.preSearch !== "none") {
      void run({ featured: "1" });
    }
    return clearGeoTimer;
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { results, status, mapMessage, selected, setSelected, ukVisible, ukHighlight, busy, query, setQuery, search, locate };
}
