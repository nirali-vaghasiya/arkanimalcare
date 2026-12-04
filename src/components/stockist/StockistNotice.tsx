// src/components/stockist/StockistNotice.tsx
const INFO_ICON = "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z";

export default function StockistNotice({ text }: { text: string }) {
  return (
    <div role="note" className="flex items-start gap-3 rounded-xl border border-border bg-trust p-4 text-sm text-muted">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="mt-0.5 shrink-0 fill-primary"><path d={INFO_ICON} /></svg>
      <div>
        <strong className="block text-xs font-bold uppercase tracking-wide text-ink-dark">Please note</strong>
        {text}
      </div>
    </div>
  );
}
