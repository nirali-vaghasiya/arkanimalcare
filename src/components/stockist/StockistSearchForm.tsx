// src/components/stockist/StockistSearchForm.tsx
"use client";

interface Props {
  busy: boolean;
  query: string;
  onQuery: (value: string) => void;
  onSearch: (query: string) => void;
  onLocate: () => void;
}

const SEARCH_ICON = "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z";
const PIN_ICON = "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z";

export default function StockistSearchForm({ busy, query, onQuery, onSearch, onLocate }: Props) {
  return (
    <form
      role="search"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(query);
      }}
      className="space-y-3 rounded-2xl bg-warm p-4"
    >
      <label htmlFor="stockist-q" className="sr-only">Town or Eircode</label>
      <div className="flex items-center rounded-full border border-border bg-white pr-1.5 focus-within:border-primary">
        <input
          id="stockist-q"
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search by town or Eircode"
          autoComplete="postal-code"
          enterKeyHint="search"
          className="min-w-0 flex-1 bg-transparent px-5 py-3 text-ink-dark outline-none"
        />
        <button
          type="submit"
          disabled={busy}
          aria-label="Search"
          title="Search"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-white hover:bg-primary-alt disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="fill-current"><path d={SEARCH_ICON} /></svg>
        </button>
      </div>

      <button
        type="button"
        onClick={onLocate}
        disabled={busy}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-dark shadow-sm hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="fill-primary"><path d={PIN_ICON} /></svg>
        Use my location
      </button>

      <p className="text-sm text-muted">
        Your browser will ask permission before sharing your location. If you decline, you can still search by town or Eircode.
      </p>
    </form>
  );
}
