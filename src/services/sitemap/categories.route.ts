import { categoryEntries } from "@/services/sitemap/sitemapSources";
import { sitemapOr503 } from "@/lib/seo/sitemap";

export async function GET(): Promise<Response> {
  return sitemapOr503(async () => [{ path: "/categories" }, ...(await categoryEntries())]);
}
