// src/components/shop/ToolbarMenu.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface ToolbarMenuItem {
  label: string;
  href: string;
  active: boolean;
}

// open/close is state (not CSS hover) so the menu shuts after a pick even while the mouse is still over it
export default function ToolbarMenu({ prefix, current, items }: { prefix: string; current: string; items: ToolbarMenuItem[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: Event) => {
      if (e.type === "keydown" ? (e as KeyboardEvent).key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <div ref={box} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-primary/40"
      >
        {prefix} <strong className="font-semibold text-ink-dark">{current}</strong>
        <svg aria-hidden viewBox="0 0 12 12" className={`h-3 w-3 text-muted transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* pt-2 is part of the hover area, so the pointer never leaves the wrapper on its way to the list */}
      <div className={`absolute left-0 top-full z-20 pt-2 transition ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <ul className="min-w-56 rounded-xl border border-border bg-white p-1.5 shadow-xl">
        {items.map((it) => (
          <li key={it.label}>
            <Link
              href={it.href}
              rel="nofollow"
              scroll={false}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm transition-colors ${
                it.active ? "bg-primary/5 font-semibold text-primary" : "text-ink-dark hover:bg-bg-alt hover:text-primary"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${it.active ? "bg-primary" : "bg-transparent"}`} />
              {it.label}
            </Link>
          </li>
        ))}
        </ul>
      </div>
    </div>
  );
}
