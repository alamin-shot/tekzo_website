import { SITE_URL } from "@/lib/seo/jsonLd";
import { SITEMAPS } from "@/data/sitemap/sitemaps.data";

export function GET(): Response {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAPS.map((path) => `  <sitemap><loc>${SITE_URL}${path}</loc></sitemap>`).join("\n")}
</sitemapindex>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
