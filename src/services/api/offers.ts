import { cache } from "react";
import type { FilterParams } from "@/types/json";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError, setIf } from "./shared";
export { getFlashSaleData } from "@/services/api/offers/flashSale";

export const getOffers = cache(async (params: FilterParams = {}): Promise<unknown> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", params.page);

    const result = await fetchPublicAPI(`/offers?${query.toString()}`, {
      tags: ["offers"],
      revalidate: false,
    });
    return dataOf(result) ?? { offers: [], seoData: null, pagination: null };
  } catch (err) {
    logFetchError("Offers Fetch Error:", err);
    return { offers: [], seoData: null, pagination: null };
  }
});

export const getOfferWithProducts = cache(async (slug: unknown, page: unknown = 1, filterParams: FilterParams = {}): Promise<unknown> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", page);
    setIf(query, "min_price", filterParams.min_price);
    setIf(query, "max_price", filterParams.max_price);
    setIf(query, "sort_by", filterParams.sort_by);
    setIf(query, "brand", filterParams.brand);
    setIf(query, "category", filterParams.category);
    setIf(query, "stock", filterParams.stock);
    const qs = query.toString();
    const endpoint = qs ? `/offer/${slug}/products?${qs}` : `/offer/${slug}/products`;
    const data = await fetchPublicAPI(endpoint, {
      tags: ["offers", `offer-${slug}`],
      revalidate: false,
    });
    return data ?? null;
  } catch (err) {
    logFetchError("Offer Fetch Error:", err);
    failPage(err);
    return null;
  }
});

// ---------- Shop ----------

export const getShopProducts = cache(async (query: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/shops?${query}`, {
      tags: ["shops"],
      revalidate: false,
    });
    return dataOf(result) ?? { products: [], seoData: null };
  } catch (err) {
    logFetchError("Shop Products Fetch Error:", err);
    return { products: [], seoData: null };
  }
});
