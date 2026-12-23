import type { FlashSaleResult } from "@/types/catalog";
import { cache } from "react";
import type { FilterParams } from "@/types/json";
import { setIf, dataOf, logFetchError } from "@/services/api/shared";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { rec } from "@/lib/json";
import { DEFAULT_FLASH_SALE_SEO } from "@/data/FlashSale/flashSaleSeo.data";

// ---------- Flash sale / offers ----------

export const getFlashSaleData = cache(async (filterParams: FilterParams = {}): Promise<FlashSaleResult> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", filterParams.page);
    setIf(query, "min_price", filterParams.min_price);
    setIf(query, "max_price", filterParams.max_price);
    setIf(query, "sort_by", filterParams.sort_by);
    setIf(query, "brand", filterParams.brand);
    setIf(query, "category", filterParams.category);
    setIf(query, "stock", filterParams.stock);
    setIf(query, "search", filterParams.search);
    setIf(query, "limit", filterParams.limit);
    const qs = query.toString();
    const endpoint = qs ? `/flash-sales?${qs}` : "/flash-sales";
    const result = await fetchPublicAPI(endpoint, {
      tags: ["offers"],
      revalidate: false,
    });
    const data = rec(dataOf(result));
    // `{ ...DEFAULT, ...cmsSeo }` — Object.assign({}, x) copies exactly what
    // object spread copies for any JSON value.
    const seoData: Record<string, unknown> = data?.seoData ? { ...DEFAULT_FLASH_SALE_SEO, ...Object.assign({}, data.seoData) } : DEFAULT_FLASH_SALE_SEO;
    return {
      products: data?.products ?? [],
      endAt: rec(data?.offer)?.end_at ?? null,
      seoData,
      description: rec(data?.offer)?.description || data?.description || seoData?.page_description || null,
    };
  } catch (err) {
    logFetchError("Flash Sale Fetch Error:", err);
    return {
      products: [],
      endAt: null,
      seoData: DEFAULT_FLASH_SALE_SEO,
      description: DEFAULT_FLASH_SALE_SEO.page_description,
    };
  }
});
