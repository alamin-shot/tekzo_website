import { blogEntries, offerEntries, outletEntries, policyEntries, usedDeviceEntries } from "@/services/sitemap/sitemapSources";
import { sitemapOr503 } from "@/lib/seo/sitemap";

/** Everything the API lists besides products, categories and brands. */
export async function GET(): Promise<Response> {
  return sitemapOr503(async () => {
    const lists = await Promise.all([blogEntries(), usedDeviceEntries(), offerEntries(), policyEntries(), outletEntries()]);
    return lists.flat();
  });
}
