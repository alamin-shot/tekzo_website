import { productEntries } from "@/lib/seo/sitemapSources";
import { sitemapOr503 } from "@/lib/seo/sitemap";

export async function GET(): Promise<Response> {
  return sitemapOr503(productEntries);
}
