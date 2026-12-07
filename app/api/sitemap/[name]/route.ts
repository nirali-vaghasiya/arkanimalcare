// app/api/sitemap/[name]/route.ts
import { getWpFile, rewriteSitemap, SITEMAP_NAME } from "@/lib/wpSitemap";

// Reached through the rewrites in next.config.mjs: /sitemap_index.xml and /<type>-sitemap.xml
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!SITEMAP_NAME.test(name)) return new Response("Not found", { status: 404 });

  try {
    const xml = rewriteSitemap(await getWpFile(`/${name}.xml`));
    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
