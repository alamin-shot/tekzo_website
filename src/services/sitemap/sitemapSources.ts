import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { fieldsOf, isList, rec } from "@/lib/json";
import type { SitemapEntry } from "@/lib/seo/sitemap";

const HOUR = 3600;
const MAX_BLOG_PAGES = 50;

const load = async (endpoint: string): Promise<unknown> => rec(await fetchPublicAPI(endpoint, { revalidate: HOUR }))?.data;

function rows(list: unknown, toPath: (item: Record<string, unknown>) => unknown): SitemapEntry[] {
  if (!isList(list)) throw new TypeError("Sitemap source is not a list");
  return list.flatMap((raw) => {
    const item = fieldsOf(raw);
    const path = toPath(item);
    return typeof path === "string" ? [{ path, lastmod: item.updated_at }] : [];
  });
}

const under = (prefix: string, key = "slug") => (item: Record<string, unknown>) => (item[key] ? `${prefix}/${String(item[key])}` : null);

export const productEntries = async () => rows(await load("/products"), under("/product"));
export const categoryEntries = async () => rows(await load("/categories"), under("/categories"));
export const brandEntries = async () => rows(await load("/brands"), under("/brands"));
export const policyEntries = async () => rows(await load("/policies"), under("/policy", "type"));
export const outletEntries = async () => rows(rec(await load("/outlets"))?.outlets, under("/outlets"));
export const offerEntries = async () => rows(rec(await load("/offers"))?.offers, under("/shop/offer"));
export const usedDeviceEntries = async () => rows(rec(await load("/pre-owneds?per_page=100"))?.pre_owneds, under("/used-device"));

export async function blogEntries(): Promise<SitemapEntry[]> {
  const first = rec(await load("/blogs?page=1"));
  const lastPage = Math.min(Number(first?.last_page) || 1, MAX_BLOG_PAGES);
  const rest = await Promise.all(Array.from({ length: lastPage - 1 }, (_, i) => load(`/blogs?page=${i + 2}`)));
  return [first, ...rest].flatMap((page) => rows(rec(page)?.data, under("/blog")));
}
