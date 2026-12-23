import type { SearchParamsRecord } from "@/types/route";

/** Added by ads and analytics; they do not change what the page shows. */
const TRACKING = /^(utm_|gad_|_)|^(gclid|gbraid|wbraid|fbclid|ttclid|msclkid|srsltid)$/;

/**
 * The page number of a plain "?page=N" address, or 1. A filtered or sorted
 * list, and a page past the last one, count as page 1: Google should keep
 * using the main address for those.
 */
export function plainPage(searchParams: SearchParamsRecord | undefined, lastPage: unknown): number {
  const params = searchParams ?? {};
  const hasFilter = Object.keys(params).some((key) => key !== "page" && params[key] && !TRACKING.test(key));
  const page = Number(params.page);
  return !hasFilter && Number.isInteger(page) && page > 1 && page <= Number(lastPage) ? page : 1;
}

/**
 * Page 2 shows other products than page 1, so it is its own page for Google
 * (its advice for paginated lists). Pointing it at page 1 hides the products
 * that are only linked from later pages.
 */
export function pagedCanonical(canonical: string, searchParams: SearchParamsRecord | undefined, lastPage: unknown): string {
  const page = plainPage(searchParams, lastPage);
  return page > 1 ? `${canonical}${canonical.includes("?") ? "&" : "?"}page=${page}` : canonical;
}

export function pagedTitle<T extends string | undefined>(title: T, searchParams: SearchParamsRecord | undefined, lastPage: unknown): T | string {
  const page = plainPage(searchParams, lastPage);
  return title && page > 1 ? `${title} - Page ${page}` : title;
}
