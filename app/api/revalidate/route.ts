// app/api/revalidate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { TAG_PATTERN } from "@/lib/cacheTags";

// Manual cache clear (secret required):
//   ?tag=all                      everything
//   ?tag=products | news | stockists | cookies | categories | brands
//   ?tag=product:calf-saver,category:cattle,brand:bolus-range,post:my-post,page:news,page:our-products
//   ?path=/product/calf-saver     also drops the rendered page for that URL
export async function GET(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const params = request.nextUrl.searchParams;
  if (!secret || params.get("secret") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const tags = (params.get("tag") ?? "").split(",").map((t) => t.trim()).filter(Boolean);
  const path = params.get("path");
  if (!tags.length && !path) {
    return NextResponse.json({ ok: false, error: "Pass tag= and/or path=" }, { status: 400 });
  }
  const bad = tags.find((t) => !TAG_PATTERN.test(t));
  if (bad) return NextResponse.json({ ok: false, error: `Unknown tag: ${bad}` }, { status: 400 });

  // expire 0 = the very next visit gets fresh data, no stale copy served
  tags.forEach((t) => revalidateTag(t, { expire: 0 }));
  if (path) revalidatePath(path);
  return NextResponse.json({ ok: true, cleared: tags, path });
}
