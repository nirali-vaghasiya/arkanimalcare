// app/api/stockists/nearest/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getStockistApiCached } from "@/lib/stockists";

// Rounded so nearby GPS fixes share one cache entry
const round = (v: string) => (Math.round(parseFloat(v) * 1000) / 1000).toString();

// Proxy so the browser never needs WP CORS and the WP URL stays server-side
export async function GET(request: NextRequest) {
  const incoming = request.nextUrl.searchParams;
  const params = new URLSearchParams();

  const q = incoming.get("q")?.trim().toLowerCase();
  const lat = incoming.get("lat");
  const lng = incoming.get("lng");
  const limit = incoming.get("limit");

  if (q) params.set("q", q);
  if (lat && lng && !Number.isNaN(parseFloat(lat)) && !Number.isNaN(parseFloat(lng))) {
    params.set("lat", round(lat));
    params.set("lng", round(lng));
  }
  if (limit && /^\d+$/.test(limit)) params.set("limit", limit);
  if (incoming.get("featured")) params.set("featured", "1");
  params.sort();

  try {
    const { status, body } = incoming.get("featured")
      ? await getStockistApiCached("ark-headless/v1/stockists", "")
      : await getStockistApiCached("kg-stockist/v1/nearest", params.toString());
    return NextResponse.json(body, { status });
  } catch {
    return NextResponse.json({ message: "Stockist search is unavailable right now." }, { status: 502 });
  }
}
