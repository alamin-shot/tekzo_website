import { SITE_URL, toIsoDate } from "@/lib/seo/jsonLd";

/** One sitemap row. `lastmod` only when the API gives a real date: Google ignores sitemaps that fake it. */
export type SitemapEntry = { path: string; lastmod?: unknown };

const XML_ENTITIES: Record<string, string> = { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" };
const escapeXml = (text: string): string => text.replace(/[<>&"']/g, (char) => XML_ENTITIES[char]);

/** Absolute URL, percent-encoded exactly like the page's canonical tag. */
export const sitemapUrl = (path: string): string => new URL(path.replace(/[?#]/g, encodeURIComponent), `${SITE_URL}/`).href;

function urlNode({ path, lastmod }: SitemapEntry): string {
  const date = toIsoDate(lastmod);
  return `  <url><loc>${escapeXml(sitemapUrl(path))}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`;
}

export function urlsetResponse(entries: SitemapEntry[]): Response {
  const unique = [...new Map(entries.map((entry) => [entry.path, entry])).values()];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map(urlNode).join("\n")}
</urlset>`;
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

/** API down: 503 makes Google retry later. An empty sitemap would be read as "these pages are gone". */
export async function sitemapOr503(build: () => Promise<SitemapEntry[]>): Promise<Response> {
  try {
    return urlsetResponse(await build());
  } catch (error) {
    console.error("Sitemap error:", error);
    return new Response("Sitemap temporarily unavailable", { status: 503, headers: { "Retry-After": "600", "Cache-Control": "no-store" } });
  }
}
