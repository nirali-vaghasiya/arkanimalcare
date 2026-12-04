// app/api/slp/search/route.ts
import { NextRequest, NextResponse } from "next/server";
import { geocodeCached, getSlpSettings, slpSearchCached } from "@/lib/slp";

const round = (n: number) => Math.round(n * 1000) / 1000;

// Location text -> coordinates -> the SLP plugin's own search; all server-side
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const q = (params.get("q") ?? "").trim().toLowerCase().slice(0, 100);
  const radius = Math.min(Math.max(parseInt(params.get("radius") ?? "", 10) || 0, 1), 1000);
  if (!q) return NextResponse.json({ error: "no_query" }, { status: 400 });

  try {
    const settings = await getSlpSettings();
    const origin = await geocodeCached(q, settings?.country ?? "IE");
    if (!origin) return NextResponse.json({ error: "bad_address" }, { status: 404 });

    const results = await slpSearchCached(round(origin.lat), round(origin.lng), radius || settings?.defaultRadius || 50);
    return NextResponse.json({ origin, results });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
