import { CATALOG_FILTER_KEYS } from "@/helpers/Catalog/catalogFilters";
import { ARRIVALS_PATH, MAX_PARCELS, MAX_PICKS, MIN_PICKS } from "@/data/NewArrival/arrivalPage.data";
import { rec } from "@/lib/json";
import type { SearchParamsRecord } from "@/types/route";
import type { ArrivalProgress, ArrivalSections } from "@/types/components/NewArrival/arrivalPage.types";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

const first = (value: unknown): string => String((Array.isArray(value) ? value[0] : value) ?? "").trim();

/** The API query of a visit: page and filters in a fixed order, so the same list is asked for once. */
export function arrivalQuery(params: SearchParamsRecord | undefined): string {
  const query = new URLSearchParams();
  const page = Number(first(params?.page));
  query.set("page", String(Number.isInteger(page) && page > 1 ? page : 1));
  for (const key of CATALOG_FILTER_KEYS) {
    const value = first(params?.[key]);
    if (value) query.set(key, value);
  }
  return query.toString();
}

/** Page 1 as it opens from the menu: no search, filter or sort. */
export const isFrontPage = (query: string): boolean => query === "page=1";

export function groupArrivals(products: ShowcaseProduct[], extraOut: ShowcaseProduct[]): ArrivalSections {
  const by = (status: ShowcaseProduct["status"]) => products.filter((product) => product.status === status);
  const [ready, soon, own] = [by("ready"), by("soon"), by("out")];
  const out = own.length ? own : extraOut;
  const pool = [...soon, ...ready, ...out].slice(0, MAX_PICKS);
  return { parcels: ready.filter(({ bookable }) => !bookable).slice(0, MAX_PARCELS), ready, soon, out, picks: pool.length >= MIN_PICKS ? pool : [] };
}

export function progressOf(pagination: unknown, page: number, count: number): ArrivalProgress {
  const p = rec(pagination);
  const perPage = Number(p?.per_page) || count;
  const total = Math.max(Number(p?.total) || 0, count);
  return { page, lastPage: Number(p?.last_page) || 1, perPage, seen: Math.min(total, (page - 1) * perPage + count), total };
}

/** The address of a page of the list, with the visit's filters. Later pages open at the products, past the banner. */
export function arrivalHref(params: SearchParamsRecord | undefined, page: number): string {
  const query = new URLSearchParams(arrivalQuery({ ...params, page }));
  if (page <= 1) query.delete("page");
  const text = query.toString();
  return `${ARRIVALS_PATH}${text ? `?${text}` : ""}${page > 1 ? "#products" : ""}`;
}
