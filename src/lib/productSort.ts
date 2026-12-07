// src/lib/productSort.ts
// Same options and order as the WordPress (Enfold) "Sort by" dropdown
export const SORT_OPTIONS = [
  { key: "default", label: "Default" },
  { key: "menu_order", label: "Custom" },
  { key: "title", label: "Name" },
  { key: "price", label: "Price" },
  { key: "date", label: "Date" },
  { key: "popularity", label: "Popularity (sales)" },
  { key: "rating", label: "Average rating" },
  { key: "relevance", label: "Relevance" },
  { key: "rand", label: "Random" },
  { key: "id", label: "Product ID" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["key"];
export type SortDir = "asc" | "desc";
export interface SortChoice {
  key: SortKey;
  dir: SortDir;
}

// WP sorts these newest/highest first until the visitor flips the arrow
const DESC_FIRST: SortKey[] = ["date", "id", "relevance"];
export const defaultDir = (key: SortKey): SortDir => (DESC_FIRST.includes(key) ? "desc" : "asc");

// WP shows no asc/desc toggle for these; they always sort best-first
const NO_DIRECTION: SortKey[] = ["default", "popularity", "rating", "rand"];
export const hasDirection = (key: SortKey) => !NO_DIRECTION.includes(key);

// WPGraphQL ProductsOrderByEnum field per option; "id" and "rand" are done in code
const GQL_FIELD: Partial<Record<SortKey, string>> = {
  menu_order: "MENU_ORDER",
  title: "NAME",
  price: "PRICE",
  date: "DATE",
  relevance: "DATE", // outside a search WP's relevance order comes out as newest first (checked against the live WP pages)
  popularity: "POPULARITY",
  rating: "RATING",
};

export function parseSort(params: { product_order?: string | string[]; product_sort?: string | string[] }): SortChoice {
  const order = Array.isArray(params.product_order) ? params.product_order[0] : params.product_order;
  const dir = Array.isArray(params.product_sort) ? params.product_sort[0] : params.product_sort;
  const key = SORT_OPTIONS.find((o) => o.key === order)?.key ?? "default";
  const given = dir?.toLowerCase();
  return { key, dir: given === "desc" || given === "asc" ? given : defaultDir(key) };
}

// sort of a plain visit (no URL params); metadata uses it so it shares the page's cached entry
export const DEFAULT_SORT: SortChoice = { key: "default", dir: "asc" };

export function toGraphQLOrderby(s: SortChoice): { field: string; order: "ASC" | "DESC" }[] | null {
  // WooCommerce "Default sorting (custom ordering + name)": menu order, ties broken by name; only "Custom" can be reversed
  if (s.key === "default" || s.key === "menu_order") {
    const order = s.key === "menu_order" && s.dir === "desc" ? "DESC" : "ASC";
    return [
      { field: "MENU_ORDER", order },
      { field: "NAME", order },
    ];
  }
  const field = GQL_FIELD[s.key];
  if (!field) return null;
  const desc = s.key === "popularity" || s.key === "rating" ? true : s.dir === "desc";
  return [{ field, order: desc ? "DESC" : "ASC" }];
}

export function sortById<T extends { databaseId: number }>(items: T[], s: SortChoice): T[] {
  if (s.key !== "id") return items;
  return [...items].sort((a, b) => (s.dir === "desc" ? b.databaseId - a.databaseId : a.databaseId - b.databaseId));
}

// "Display N products per page" — WP offers 1x/2x/3x of its per-page setting (15 here)
export const PER_PAGE = 15;
export const COUNT_OPTIONS = [PER_PAGE, PER_PAGE * 2, PER_PAGE * 3];

export type SearchParams = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export interface ListingView {
  sort: SortChoice;
  count: number;
  page: number;
}

export function parseListing(params: SearchParams): ListingView {
  const count = Number(first(params.product_count));
  const page = Math.floor(Number(first(params.paged)));
  return {
    sort: parseSort(params),
    count: COUNT_OPTIONS.includes(count) ? count : PER_PAGE,
    page: page > 0 ? page : 1,
  };
}

// keeps the other listing params so sort / display / page links never reset each other
export function listingHref(basePath: string, v: ListingView, change: Partial<{ order: SortKey; dir: SortDir; count: number; page: number }>) {
  const order = change.order ?? v.sort.key;
  const dir = change.dir ?? (change.order ? defaultDir(order) : v.sort.dir);
  const count = change.count ?? v.count;
  const page = change.page ?? (change.order || change.dir || change.count ? 1 : v.page);
  const q = new URLSearchParams();
  if (order !== "default") {
    q.set("product_order", order);
    if (hasDirection(order) && dir !== defaultDir(order)) q.set("product_sort", dir);
  }
  if (count !== PER_PAGE) q.set("product_count", String(count));
  if (page > 1) q.set("paged", String(page));
  const s = q.toString();
  return s ? `${basePath}?${s}` : basePath;
}

export function paginate<T>(items: T[], v: ListingView) {
  const pages = Math.max(1, Math.ceil(items.length / v.count));
  const page = Math.min(v.page, pages);
  return { items: items.slice((page - 1) * v.count, page * v.count), page, pages };
}

// GraphQL has no random order; shuffled per request (this part of the page is never cached)
export function shuffle<T>(items: T[], s: SortChoice): T[] {
  if (s.key !== "rand") return items;
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
