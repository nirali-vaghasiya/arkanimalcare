// src/components/slp/SlpSearchForm.tsx
"use client";

import { useState } from "react";
import type { SlpSettings } from "@/types/slp";

interface Props {
  settings: SlpSettings;
  busy: boolean;
  onSearch: (query: string, radius: number) => void;
}

export default function SlpSearchForm({ settings, busy, onSearch }: Props) {
  const [query, setQuery] = useState("");
  const [radius, setRadius] = useState(settings.defaultRadius);

  return (
    <form
      role="search"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(query, radius);
      }}
      className="grid gap-4 rounded-2xl bg-warm p-4 sm:grid-cols-[1fr_auto_auto] sm:items-end"
    >
      <div>
        <label htmlFor="slp-q" className="mb-1.5 block text-sm font-semibold text-ink-dark">{settings.labelSearch}</label>
        <input
          id="slp-q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Town, county or Eircode"
          className="w-full rounded-full border border-border bg-white px-5 py-3 text-ink-dark outline-none focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="slp-radius" className="mb-1.5 block text-sm font-semibold text-ink-dark">{settings.labelRadius}</label>
        <select
          id="slp-radius"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          className="w-full cursor-pointer rounded-full border border-border bg-white px-5 py-3 text-ink-dark outline-none focus:border-primary"
        >
          {settings.radii.map((r) => (
            <option key={r} value={r}>{r} {settings.unit}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="cursor-pointer rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-alt disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Searching…" : "Find Locations"}
      </button>
    </form>
  );
}
