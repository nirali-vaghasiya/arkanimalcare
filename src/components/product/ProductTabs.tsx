"use client";
// src/components/product/ProductTabs.tsx
import { useState } from "react";

// tab bar — currently only "Description"; add more tabs to the array when needed
export default function ProductTabs({ description }: { description: string }) {
  const tabs = [{ id: "description", label: "Description", html: description }];
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <section className="mx-auto max-w-[1460px] px-6 pb-4 pt-10 md:pt-14">
      <div role="tablist" className="flex gap-6 border-b border-ink/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={`-mb-px border-b-2 px-1 pb-3 text-base font-semibold transition-colors ${
              active === t.id ? "border-primary text-primary" : "border-transparent text-muted hover:text-primary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <article
        role="tabpanel"
        className="prose prose-sm mt-6 max-w-none text-ink [&_a]:text-primary [&_strong]:!text-primary [&_table]:!block [&_table]:!w-full [&_table]:my-6 [&_table]:overflow-hidden [&_table]:rounded-xl [&_table]:border [&_table]:border-ink/10 [&_table]:bg-white [&_table]:shadow-sm [&_tbody]:!block [&_tr]:!flex [&_tr]:!w-full [&_tr]:border-b [&_tr]:border-ink/10 [&_tr:last-child]:border-b-0 [&_td]:!block [&_td]:!w-auto [&_td]:flex-1 [&_td]:!border-0 [&_td]:px-5 [&_td]:py-3 [&_td:empty]:!hidden [&_td:not(:only-child):last-child]:flex-none [&_td:not(:only-child):last-child]:basis-2/5 [&_td:not(:only-child):last-child]:font-semibold [&_td:not(:only-child):last-child]:text-ink-dark [&_tr:nth-child(even)]:bg-bg-alt [&_tr:first-child]:bg-primary/10 [&_tr:first-child]:text-primary [&_tr:nth-child(2)]:!bg-primary [&_tr:nth-child(2)_*]:!text-white"
        dangerouslySetInnerHTML={{ __html: current.html }}
      />
    </section>
  );
}
