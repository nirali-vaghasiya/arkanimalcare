// src/components/stockist/StockistUkBlock.tsx
"use client";

import { useEffect, useRef } from "react";
import type { StockistSettings } from "@/types/stockist";

export default function StockistUkBlock({ uk, highlight }: { uk: StockistSettings["uk"]; highlight: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  // A UK postcode search jumps the visitor to the contact details
  useEffect(() => {
    if (highlight) ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [highlight]);

  return (
    <div ref={ref} className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ${highlight ? "ring-primary/40" : "ring-border"}`}>
      <h3 className="text-lg font-bold text-ink-dark">Visiting from the UK?</h3>
      {uk.message && <p className="mt-2 text-sm text-muted">{uk.message}</p>}
      <ul className="mt-3 space-y-1 text-sm">
        {uk.phone && (
          <li><span className="mr-2 font-semibold">Phone</span><a className="hover:text-primary" href={uk.phoneHref}>{uk.phone}</a></li>
        )}
        {uk.email && (
          <li><span className="mr-2 font-semibold">Email</span><a className="hover:text-primary" href={`mailto:${uk.email}`}>{uk.email}</a></li>
        )}
      </ul>
    </div>
  );
}
