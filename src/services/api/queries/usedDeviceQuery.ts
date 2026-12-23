import type { UsedDeviceQueryInput } from "@/types/props/product";

// /pre-owneds filters server-side on every catalog key (brand, category,
// search, min_price, max_price, stock, sort_by incl. "newest"), so they are
// all forwarded and pagination / totals cover the whole list, not one page.
export function buildUsedDeviceQuery(params: UsedDeviceQueryInput) {
  const query = new URLSearchParams();
  for (const key of ["page", "brand", "category", "search", "min_price", "max_price", "stock", "sort_by"] as const) {
    if (params[key]) query.set(key, String(params[key]));
  }
  return query.toString();
}
