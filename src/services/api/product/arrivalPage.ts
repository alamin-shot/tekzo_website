import { cache } from "react";
import { ARRIVALS_DESCRIPTION, EXTRA_OUT } from "@/data/NewArrival/arrivalPage.data";
import { arrivalQuery, groupArrivals, isFrontPage, progressOf } from "@/helpers/NewArrival/arrivalPage.helpers";
import { photoOf, statusOf, toShowcaseProducts } from "@/helpers/Showcase/showcaseProduct.helpers";
import { fieldsOf } from "@/lib/json";
import { getNewArrivalProducts } from "@/services/api/product/newArrivals";
import { getProductLooks } from "@/services/media/productLook.service";
import type { ArrivalPage } from "@/types/components/NewArrival/arrivalPage.types";
import type { NewArrivalResult } from "@/types/catalog";
import type { SearchParamsRecord } from "@/types/route";

// Server only (reads photos with sharp): import it from here, not from services/api/index.ts.

/** One request per list and visit; the page and its metadata both ask for it. */
const readList = cache((query: string): Promise<NewArrivalResult> => {
  const { page, ...filters } = Object.fromEntries(new URLSearchParams(query));
  return getNewArrivalProducts(page, filters);
});

/** The list as the API sent it, for the page's title and address. */
export const getArrivalList = (params: SearchParamsRecord | undefined): Promise<NewArrivalResult> => readList(arrivalQuery(params));

/** Two products to sit beside the game when page 1 has none that are out of stock. */
async function extraOutOfStock(shown: unknown[]): Promise<unknown[]> {
  if (shown.some((raw) => statusOf(fieldsOf(raw)) === "out")) return [];
  const { products } = await readList("page=1&stock=out_of_stock");
  return products.filter((raw) => statusOf(fieldsOf(raw)) === "out").slice(0, EXTRA_OUT);
}

export async function getArrivalPage(params: SearchParamsRecord | undefined): Promise<ArrivalPage> {
  const query = arrivalQuery(params);
  const { products: raw, pagination, description, failed = false } = await readList(query);
  const front = isFrontPage(query) && raw.length > 0;
  const extra = front ? await extraOutOfStock(raw) : [];
  const all = [...raw, ...extra];
  const looks = await getProductLooks(all.map(photoOf));
  const products = toShowcaseProducts(raw, looks);
  return {
    failed,
    raw,
    products,
    sections: front ? groupArrivals(products, toShowcaseProducts(extra, looks.slice(raw.length))) : null,
    progress: progressOf(pagination, Number(new URLSearchParams(query).get("page")), raw.length),
    description: typeof description === "string" && description ? description : ARRIVALS_DESCRIPTION,
  };
}
