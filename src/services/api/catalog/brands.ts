import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { logFetchError, dataOf, setIf } from "@/services/api/shared";

// ---------- Brands ----------

// full brands listing page payload (banner/seo + brand cards) — distinct from getBrands()
export const getAllBrands = cache(async (): Promise<unknown> => {
  try {
    return await fetchPublicAPI("/all-brands", {
      tags: ["brands"],
      revalidate: 3600,
    });
  } catch (err) {
    logFetchError("All Brands Fetch Error:", err);
    return null;
  }
});

// lightweight brand list used by navbar/home/shop
export const getBrands = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/brands", {
      tags: ["brands"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Brands Fetch Error:", err);
    return [];
  }
});

export const getBrandProducts = cache(
  async (
    slug: unknown,
    category?: unknown,
    page?: unknown,
    sortBy?: unknown,
    stock?: unknown,
    minPrice?: unknown,
    maxPrice?: unknown,
    search?: unknown,
  ): Promise<unknown> => {
    try {
      const query = new URLSearchParams();
      setIf(query, "category", category);
      setIf(query, "page", page);
      setIf(query, "sort_by", sortBy);
      setIf(query, "stock", stock);
      setIf(query, "min_price", minPrice);
      setIf(query, "max_price", maxPrice);
      setIf(query, "search", search);
      const qs = query.toString();
      const endpoint = qs ? `/brand/${slug}/products?${qs}` : `/brand/${slug}/products`;
      const result = await fetchPublicAPI(endpoint, {
        tags: ["brands", `brand-${slug}`],
        revalidate: false,
      });
      return dataOf(result) ?? null;
    } catch (err) {
      logFetchError("Brand Products Fetch Error:", err);
      failPage(err);
      return null;
    }
  },
);
