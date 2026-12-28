import { cache } from "react";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError, setIf } from "@/services/api/shared";
import { isList, rec } from "@/lib/json";
import type { FilterParams } from "@/types/json";
import type { NewArrivalResult } from "@/types/catalog";

// ---------- New arrivals ----------

export const getHomeNewArrivalProducts = cache(async (): Promise<unknown[]> => {
  try {
    const result = await fetchPublicAPI("/home-new-arrival-products", {
      tags: ["new-arrival-products"],
      revalidate: false,
    });
    const data = dataOf(result);
    if (isList(data)) {
      return data;
    }
    const nested = rec(data)?.data;
    if (isList(nested)) {
      return nested;
    }
    const products = rec(data)?.products;
    if (isList(products)) {
      return products;
    }
    return [];
  } catch (err) {
    logFetchError("Home New Arrival Products Fetch Error:", err);
    return [];
  }
});

export const getNewArrivalProducts = cache(async (page: unknown = 1, filterParams: FilterParams = {}): Promise<NewArrivalResult> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", page);
    setIf(query, "min_price", filterParams.min_price);
    setIf(query, "max_price", filterParams.max_price);
    setIf(query, "sort_by", filterParams.sort_by);
    setIf(query, "brand", filterParams.brand);
    setIf(query, "category", filterParams.category);
    setIf(query, "stock", filterParams.stock);
    setIf(query, "search", filterParams.search);
    const qs = query.toString();
    const endpoint = qs ? `/new-arrival-products?${qs}` : "/new-arrival-products";
    const result = await fetchPublicAPI(endpoint, {
      tags: ["new-arrival-products"],
      revalidate: false,
    });

    const dataObj = dataOf(result);
    const d = rec(dataObj);
    const products: unknown[] = isList(d?.data) ? d.data : isList(dataObj) ? dataObj : isList(d?.products) ? d.products : [];
    const pagination = d?.pagination ?? null;
    const seoData = d?.seoData ?? null;
    const description = d?.description || rec(d?.seoData)?.page_description || null;
    return {
      products,
      pagination,
      seoData,
      description,
    };
  } catch (err) {
    logFetchError("New Arrival Products Fetch Error:", err);
    return { products: [], pagination: null, seoData: null, description: null, failed: true };
  }
});
