// src/components/shop/CategoryFilterNav.tsx
import Link from "next/link";
import type { FilterPill } from "@/lib/queries/products";

interface CategoryFilterNavProps {
  filters: FilterPill[];
  activeHref: string;
}

// pill nav shown above every product listing — filters come from live WP categories/brands, not a hardcoded list
export default function CategoryFilterNav({ filters = [], activeHref }: CategoryFilterNavProps) {
  return (
    <nav aria-label="Browse product ranges" className="flex flex-wrap gap-2.5">
      {filters.map((c) => {
        const active = c.href === activeHref;
        return (
          <Link
            key={c.href}
            href={c.href}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              active
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-ink-dark hover:border-primary/40 hover:text-primary"
            }`}
          >
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
