// src/types/productListing.ts
export interface FilterPill {
  label: string;
  href: string;
}

export interface ListProduct {
  databaseId: number;
  name: string;
  slug: string;
  image: { sourceUrl: string; altText: string | null } | null;
}

export interface ListingGroup {
  name: string;
  slug: string;
  image: { sourceUrl: string; altText: string | null } | null;
  products: ListProduct[];
}

