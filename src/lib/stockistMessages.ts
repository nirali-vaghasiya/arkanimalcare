// src/lib/stockistMessages.ts
// Same wording as the WP locator plugin so both sites read identically
export const MSG = {
  searching: "Searching…",
  locating: "Getting your location…",
  denied: "Location access was declined. Please type your town or Eircode instead.",
  unsupported: "Your browser does not support location sharing. Please type your town or Eircode.",
  insecure: "Location sharing needs a secure (https) connection. Please type your town or Eircode instead.",
  unavailable: "We could not read your location. Please type your town or Eircode instead.",
  noQuery: "Please enter a town or Eircode.",
  noResults: "No stockists found near that location yet. Please contact us and we will point you to your closest option.",
  genericError: "Something went wrong. Please try again.",
  mapEmpty: "Search above to see stockists on the map.",
  mapUk: "This map shows Irish stockists only. Please use the UK contact details shown alongside.",
  mapNone: "No stockists to show for that search.",
  resultsNear: (label: string) => `Nearest stockists to ${label}`,
  allListed: (n: number) =>
    n === 1
      ? "1 stockist across Ireland — search above to find your nearest"
      : `All ${n} stockists across Ireland — search above to find your nearest`,
} as const;

// Time zone only (no IP lookup, no cookie consent needed) — same guess the WP plugin makes
export function looksUk(): boolean {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return zone === "Europe/London" || zone === "Europe/Belfast";
  } catch {
    return false;
  }
}
