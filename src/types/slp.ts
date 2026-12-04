// src/types/slp.ts
export interface SlpSettings {
  unit: "km" | "mi";
  radii: number[];
  defaultRadius: number;
  maxResults: number;
  country: string;
  labelSearch: string;
  labelRadius: string;
  labelDirections: string;
  labelPhone: string;
  labelEmail: string;
  labelWebsite: string;
  instructions: string;
  messageNoResults: string;
  messageBadAddress: string;
  showOnLoad: boolean;
  map: { lat: number; lng: number; zoom: number; height: number };
}

export interface SlpLocation {
  id: string;
  name: string;
  address: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  lat: string;
  lng: string;
  phone: string;
  email: string;
  url: string;
  hours: string;
  distance: number;
}

export interface SlpSearchResponse {
  origin: { lat: number; lng: number; label: string };
  results: SlpLocation[];
}

export interface WpPageContent {
  title: string;
  content: string;
}
