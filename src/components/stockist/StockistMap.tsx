// src/components/stockist/StockistMap.tsx
"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Selection } from "@/hooks/useStockistLocator";

// Just what the map needs, so both locators (KG and SLP) can share it
export interface MapPoint {
  name: string;
  address: string;
  lat: string;
  lng: string;
}

interface Props {
  stockists: MapPoint[];
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  selected: Selection | null;
  onMarkerClick: (index: number) => void;
  message: string;
  style: "soft" | "grey" | "osm";
}

// Same tile looks as the WP plugin; full class strings so Tailwind can see them
const TILE_STYLE: Record<Props["style"], string> = {
  soft: "[&_.leaflet-tile-pane]:saturate-[0.55] [&_.leaflet-tile-pane]:brightness-[1.06] [&_.leaflet-tile-pane]:contrast-[0.94]",
  grey: "[&_.leaflet-tile-pane]:grayscale-[0.85] [&_.leaflet-tile-pane]:brightness-[1.08] [&_.leaflet-tile-pane]:contrast-[0.9]",
  osm: "",
};

const PIN_BASE =
  "flex h-[30px] w-[30px] items-center justify-center rounded-full border-2 border-white text-[0.85rem] font-bold leading-none text-white shadow-md transition-transform";
const PIN_IDLE = "bg-primary";
const PIN_ACTIVE = "bg-ink-dark scale-[1.2]";

const PIN_HTML = (n: number) => `<span class="${PIN_BASE} ${PIN_IDLE}">${n}</span>`;

export default function StockistMap({ stockists, selected, onMarkerClick, message, style, center = [53.4, -7.9], zoom = 6, heightClass = "h-[360px] min-[900px]:h-auto min-[900px]:min-h-[650px] min-[900px]:flex-1" }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const clickRef = useRef(onMarkerClick);
  clickRef.current = onMarkerClick;

  useEffect(() => {
    if (!boxRef.current) return;
    const map = L.map(boxRef.current, { scrollWheelZoom: false }).setView(center, zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    mapRef.current = map;

    // Map height follows the left column, which grows once the list renders — refit so the zoom matches the WP page
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        map.invalidateSize();
        if (boundsRef.current) map.fitBounds(boundsRef.current, { padding: [40, 40], maxZoom: 13 });
      }, 100);
    });
    observer.observe(boxRef.current);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Redraw pins whenever the result set changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = [];

    const bounds: L.LatLngTuple[] = [];
    stockists.forEach((s, i) => {
      const lat = parseFloat(s.lat);
      const lng = parseFloat(s.lng);
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;

      const marker = L.marker([lat, lng], {
        title: s.name,
        icon: L.divIcon({ className: "", html: PIN_HTML(i + 1), iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] }),
      }).addTo(map);

      // Built with DOM nodes, never innerHTML, so names cannot inject markup
      const popup = document.createElement("div");
      const name = document.createElement("strong");
      const addr = document.createElement("div");
      name.textContent = s.name;
      addr.textContent = s.address;
      popup.append(name, addr);
      marker.bindPopup(popup);
      marker.on("click", () => clickRef.current(i));

      markersRef.current[i] = marker;
      bounds.push([lat, lng]);
    });

    // Container was empty/hidden until now, so Leaflet needs a nudge before fitting
    const t = window.setTimeout(() => {
      map.invalidateSize();
      boundsRef.current = bounds.length ? L.latLngBounds(bounds) : null;
      if (boundsRef.current) map.fitBounds(boundsRef.current, { padding: [40, 40], maxZoom: 13 });
    }, 120);
    return () => window.clearTimeout(t);
  }, [stockists]);

  // Highlight the picked pin, and pan to it when the card was clicked
  useEffect(() => {
    markersRef.current.forEach((m, i) => {
      const pin = m?.getElement()?.querySelector("span");
      if (!pin) return;
      const active = i === selected?.index;
      pin.className = `${PIN_BASE} ${active ? PIN_ACTIVE : PIN_IDLE}`;
    });
    const marker = selected ? markersRef.current[selected.index] : undefined;
    if (selected?.pan && marker && mapRef.current) {
      mapRef.current.panTo(marker.getLatLng(), { animate: true });
      marker.openPopup();
    }
  }, [selected, stockists]);

  return (
    <div className={`relative isolate z-0 ${heightClass}`}>
      <div
        ref={boxRef}
        role="application"
        aria-label="Map of stockists"
        className={`absolute inset-0 overflow-hidden rounded-2xl ${TILE_STYLE[style]}`}
      />
      {message && (
        <p className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center rounded-2xl bg-white/70 p-6 text-center text-sm font-semibold text-ink-dark">
          {message}
        </p>
      )}
    </div>
  );
}
