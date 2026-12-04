// src/components/slp/SlpCard.tsx
import type { SlpLocation, SlpSettings } from "@/types/slp";

interface Props {
  location: SlpLocation;
  rank: number;
  selected: boolean;
  settings: SlpSettings;
  onSelect: () => void;
}

const NAV_ICON = "M21.71 2.29a1 1 0 0 0-1.05-.23l-18 7a1 1 0 0 0-.1 1.85l7.54 2.78 2.78 7.54a1 1 0 0 0 .92.67h.06a1 1 0 0 0 .92-.66l7-18a1 1 0 0 0-.07-1.95z";

export default function SlpCard({ location: l, rank, selected, settings, onSelect }: Props) {
  const place = [l.address, l.address2, l.city, l.state, l.zip].filter(Boolean).join(", ");
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;

  return (
    <article
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("a")) onSelect();
      }}
      className={`flex cursor-pointer flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 transition-shadow ${
        selected ? "ring-primary/35 shadow-md" : "ring-border"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
            selected ? "bg-primary text-white" : "bg-primary/10 text-primary-alt"
          }`}
        >
          {rank}
        </span>
        <h3 className="min-w-0 flex-1 text-base font-bold leading-snug text-ink-dark">{l.name}</h3>
        <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {l.distance} {settings.unit}
        </span>
      </div>

      <p className="text-sm text-muted [overflow-wrap:anywhere]">{place}</p>

      <ul className="space-y-1 text-sm">
        {l.phone && <li>{settings.labelPhone}: <a className="hover:text-primary" href={`tel:${l.phone.replace(/[^\d+]/g, "")}`}>{l.phone}</a></li>}
        {l.email && <li>{settings.labelEmail}: <a className="hover:text-primary [overflow-wrap:anywhere]" href={`mailto:${l.email}`}>{l.email}</a></li>}
        {l.url && <li><a className="hover:text-primary" href={l.url} target="_blank" rel="noopener noreferrer">{settings.labelWebsite}</a></li>}
      </ul>

      <a
        href={directions}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-ink-dark hover:border-primary hover:text-primary"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden className="fill-primary"><path d={NAV_ICON} /></svg>
        {settings.labelDirections}
      </a>
    </article>
  );
}
