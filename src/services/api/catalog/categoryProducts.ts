import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import { setIf, dataOf, logFetchError } from "@/services/api/shared";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";

export const getCategoryProductsBySlug = cache(
  async (
    slug: unknown,
    brand?: unknown,
    page?: unknown,
    sortBy?: unknown,
    stock?: unknown,
    minPrice?: unknown,
    maxPrice?: unknown,
    search?: unknown,
  ): Promise<unknown> => {
    try {
      const query = new URLSearchParams();
      setIf(query, "brand", brand);
      setIf(query, "page", page);
      setIf(query, "sort_by", sortBy);
      setIf(query, "stock", stock);
      setIf(query, "min_price", minPrice);
      setIf(query, "max_price", maxPrice);
      setIf(query, "search", search);
      // Smaller pages mean fewer product cards to hydrate client-side per
      // request — each card mounts several client components (PreFetchLink
      // links, cart modal trigger), so this directly cuts TBT on category pages.
      query.set("per_page", String(8));
      const qs = query.toString();
      const endpoint = `/category/${slug}/products?${qs}`;
      const result = await fetchPublicAPI(endpoint, {
        tags: ["categories", `category-${slug}`],
        revalidate: false,
      });
      return dataOf(result) ?? null;
    } catch (err) {
      logFetchError("Category Products By Slug Fetch Error:", err);
      failPage(err);
      return null;
    }
  },
);
