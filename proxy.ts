// proxy.ts
import { NextRequest, NextResponse } from "next/server";

// Next dev treats a browser reload (Cache-Control: no-cache) as "refetch everything"; drop it so only /api/revalidate clears the cache
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.delete("cache-control");
  headers.delete("pragma");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
