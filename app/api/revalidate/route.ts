// app/api/revalidate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

const ALLOWED_TAGS = ["stockists"];

// Manual cache clear: open /api/revalidate?secret=<REVALIDATE_SECRET>&tag=stockists in a browser
export async function GET(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const params = request.nextUrl.searchParams;
  if (!secret || params.get("secret") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const tag = params.get("tag") ?? "stockists";
  if (!ALLOWED_TAGS.includes(tag)) {
    return NextResponse.json({ ok: false, error: "Unknown tag" }, { status: 400 });
  }

  // expire 0 = the very next visit gets fresh data, no stale copy served
  revalidateTag(tag, { expire: 0 });
  return NextResponse.json({ ok: true, cleared: tag });
}
