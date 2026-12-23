import type { RefurbishedResult } from "@/types/device";
import { rec } from "@/lib/json";
import { dataOf, setIf, logFetchError } from "@/services/api/shared";
import { cache } from "react";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";

// ---------- Refurbished ----------

export const refurbishedResult = (result: unknown): RefurbishedResult => {
  const data = rec(dataOf(result));
  return {
    products: data?.data ?? [],
    data: data?.data ?? [],
    pagination: data?.pagination ?? null,
  };
};

// Accepts (params object) | (query string "a=b" / "?a=b") | positional (brand, page, sortBy, stock, minPrice, maxPrice).
export const getRefurbishedProducts = cache(
  async (
    brandOrParams: unknown = {},
    pageArg?: unknown,
    sortByArg?: unknown,
    stockArg?: unknown,
    minPriceArg?: unknown,
    maxPriceArg?: unknown,
  ): Promise<RefurbishedResult> => {
    try {
      let brand: unknown, page: unknown, sortBy: unknown, stock: unknown, minPrice: unknown, maxPrice: unknown, perPage: unknown, search: unknown;

      const params = rec(brandOrParams);
      if (params) {
        brand = params.brand;
        page = params.page;
        sortBy = params.sort_by || params.sortBy;
        stock = params.stock;
        minPrice = params.min_price || params.minPrice;
        maxPrice = params.max_price || params.maxPrice;
        perPage = params.per_page || params.perPage;
        search = params.search || params.query;
      } else if (typeof brandOrParams === "string" && (brandOrParams.includes("=") || brandOrParams.startsWith("?"))) {
        const qs = brandOrParams.startsWith("?") ? brandOrParams.slice(1) : brandOrParams;
        const endpoint = qs ? `/refurbisheds?${qs}` : "/refurbisheds";
        const result = await fetchPublicAPI(endpoint, {
          tags: ["refurbisheds"],
          revalidate: false,
        });
        return refurbishedResult(result);
      } else {
        brand = brandOrParams;
        page = pageArg;
        sortBy = sortByArg;
        stock = stockArg;
        minPrice = minPriceArg;
        maxPrice = maxPriceArg;
      }

      const query = new URLSearchParams();
      setIf(query, "brand", brand);
      setIf(query, "page", page);
      setIf(query, "sort_by", sortBy);
      setIf(query, "stock", stock);
      setIf(query, "min_price", minPrice);
      setIf(query, "max_price", maxPrice);
      setIf(query, "per_page", perPage);
      setIf(query, "search", search);
      const qs = query.toString();
      const endpoint = qs ? `/refurbisheds?${qs}` : "/refurbisheds";
      const result = await fetchPublicAPI(endpoint, {
        tags: ["refurbisheds"],
        revalidate: false,
      });
      return refurbishedResult(result);
    } catch (err) {
      logFetchError("Refurbished Products Fetch Error:", err);
      return { products: [], data: [], pagination: null };
    }
  },
);

export const getRefurbisheds = getRefurbishedProducts;

export const getRefurbishedBrands = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/refurbished-brands", {
      tags: ["refurbished-brands"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Refurbished Brands Fetch Error:", err);
    return [];
  }
});
