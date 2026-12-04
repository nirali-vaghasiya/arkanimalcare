"use client";

// src/components/ui/SectionNav.tsx
// "On this page" list. The current section's <li> turns red while scrolling, but only when the list
// sits beside the content (lg and up, same breakpoint as the page's two-column grid).
import { useEffect, useState } from "react";

export default function SectionNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sideBySide = window.matchMedia("(min-width: 1024px)");

    function update() {
      if (!sideBySide.matches) {
        setActive(null);
        return;
      }
      // the last section whose top has passed the line just under the sticky header
      const line = 180;
      let current = items[0]?.id ?? null;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // at the very bottom of the page, the last section is the current one
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.id ?? null;
      }
      setActive(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    sideBySide.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      sideBySide.removeEventListener("change", update);
    };
  }, [items]);

  return (
    <ol className="mt-3 grid gap-1 text-sm">
      {items.map((s, i) => {
        const on = s.id === active;
        return (
          <li
            key={s.id}
            aria-current={on ? "true" : undefined}
            className={`rounded-lg border-l-2 transition-colors ${
              on ? "border-primary bg-primary/5 text-primary" : "border-transparent text-ink-dark"
            }`}
          >
            <a href={`#${s.id}`} className="flex gap-2 py-1.5 pr-2 pl-3 font-medium transition-colors hover:text-primary">
              <span className={on ? "text-primary" : "text-muted"}>{i + 1}.</span>
              {s.title}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
