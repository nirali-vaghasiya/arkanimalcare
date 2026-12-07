// app/robots.txt/route.ts
import { getWpFile, rewriteRobots } from "@/lib/wpSitemap";

export async function GET() {
  try {
    const txt = rewriteRobots(await getWpFile("/robots.txt"));
    return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
