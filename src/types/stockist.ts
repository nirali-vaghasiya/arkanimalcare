// src/types/stockist.ts
export interface StockistBannerSettings {
  enabled: boolean;
  text: string;
  subtext: string;
  position: "bottom-center" | "bottom-left" | "bottom-right";
  bg: string;
  color: string;
  hideOnLocator: boolean;
  excludeIds: string;
}

export interface StockistSettings {
  locatorPath: string;
  heading: string;
  introText: string;
  availability: string;
  resultsCount: number;
  distanceUnit: "km" | "mi";
  preSearch: "all" | "featured" | "none";
  mapEnabled: boolean;
  mapStyle: "soft" | "grey" | "osm";
  ukDisplay: "auto" | "always" | "never";
  uk: { message: string; phone: string; phoneHref: string; email: string; ready: boolean };
  banner: StockistBannerSettings;
}

export interface Stockist {
  id: number;
  name: string;
  address: string;
  town: string;
  county: string;
  eircode: string;
  lat: string;
  lng: string;
  phone: string;
  phone_href: string;
  email: string;
  website: string;
  distance: number | null;
  distance_unit: string;
  directions_url: string;
}

export interface NearestResponse {
  uk: boolean;
  message?: string;
  phone?: string;
  email?: string;
  query_type?: string;
  origin?: { lat: number; lng: number; label: string } | null;
  results: Stockist[];
  availability?: string;
}

export interface NearestError {
  code?: string;
  message: string;
}
