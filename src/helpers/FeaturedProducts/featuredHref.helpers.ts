import { FEATURED_PATH } from "@/data/FeaturedProducts/featuredPage.data";

/** The page's address with one parameter changed; "" takes it out. The others stay. */
export function featuredHrefWith(current: string, key: "search" | "sort_by", value: string): string {
  const params = new URLSearchParams(current);
  if (value) params.set(key, value);
  else params.delete(key);
  const query = params.toString();
  return `${FEATURED_PATH}${query ? `?${query}` : ""}`;
}
