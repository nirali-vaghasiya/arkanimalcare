// src/components/shop/CategoryFilterNav.tsx
import Link from "next/link";
import { categoryFilters } from "@/lib/data/products";

interface CategoryFilterNavProps {
  activeHref: string;
}

// pill nav shown above every product listing — mirrors live site's category switcher
export default function CategoryFilterNav({ activeHref }: CategoryFilterNavProps) {
  return (
    <nav aria-label="Browse product ranges" className="flex flex-wrap gap-2.5">
      {categoryFilters.map((c) => {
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
