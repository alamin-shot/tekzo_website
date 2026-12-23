import { SITE_URL } from "@/lib/seo/jsonLd";

const SITEMAPS = [
  "/static-pages-sitemap.xml",
  "/shop/sitemap.xml",
  "/categories/sitemap.xml",
  "/brands/sitemap.xml",
  "/content-sitemap.xml",
];

export function GET(): Response {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAPS.map((path) => `  <sitemap><loc>${SITE_URL}${path}</loc></sitemap>`).join("\n")}
</sitemapindex>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
