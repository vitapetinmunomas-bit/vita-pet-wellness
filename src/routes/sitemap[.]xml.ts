import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { PUBLIC_ORIGIN } from "@/lib/product";
export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: { handlers: { GET: async () => {
    const router = (await getRouterInstance()) ?? (await import("@/router")).getRouter();
    const entries = sitemapStaticPaths(router).map(path => ({ path }));
    if (entries.length === 0) return new Response("No public pages included", { status: 404 });
    return new Response(sitemapXML(PUBLIC_ORIGIN, entries), { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
  } } },
});
