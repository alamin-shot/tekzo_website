import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError, setIf } from "@/services/api/shared";
import { rec, isList } from "@/lib/json";

// ---------- Pre-owned / used devices ----------

export const getHomePreOwnedProducts = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/home-pre-owned-products", {
      tags: ["used-devices"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Home Pre-owned Products Fetch Error:", err);
    return [];
  }
});

export const getGroupedPreOwnedProducts = cache(async (page?: unknown, perPage?: unknown, limit?: unknown, brandSlugs?: unknown): Promise<unknown> => {
  try {
    const query = new URLSearchParams();
    setIf(query, "page", page);
    setIf(query, "per_page", perPage);
    setIf(query, "limit", limit);
    // JS: `if (brandSlugs?.length) query.set("brand", brandSlugs.join(","))` —
    // a non-array with a length (e.g. a string) threw on .join; kept.
    const slugsLength = typeof brandSlugs === "string" ? brandSlugs.length : rec(brandSlugs)?.length;
    if (slugsLength) {
      if (!isList(brandSlugs)) throw new TypeError("brandSlugs.join is not a function");
      query.set("brand", brandSlugs.join(","));
    }
    const qs = query.toString();
    const endpoint = qs ? `/pre-owneds/grouped?${qs}` : "/pre-owneds/grouped";
    const result = await fetchPublicAPI(endpoint, {
      tags: ["used-devices"],
      revalidate: false,
    });
    return dataOf(result) ?? { groups: [], pagination: null, seoData: null };
  } catch (err) {
    logFetchError("Grouped Pre-owned Products Fetch Error:", err);
    return { groups: [], pagination: null, seoData: null };
  }
});

// Brands with at least one available pre-owned unit — for the marketplace
// filter sidebar (narrower than the site-wide brand list).
export const getPreOwnedBrands = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/pre-owneds/brands", {
      tags: ["used-devices"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Pre-owned Brands Fetch Error:", err);
    return [];
  }
});

export const getPreOwnedProducts = cache(async (slug: unknown, page?: unknown): Promise<unknown> => {
  try {
    const endpoint = page ? `/pre-owneds/${slug}/products?page=${page}` : `/pre-owneds/${slug}/products`;
    return await fetchPublicAPI(endpoint, {
      tags: ["used-devices", `used-device-${slug}`],
      revalidate: false,
    });
  } catch (err) {
    logFetchError("Pre-owned Products Fetch Error:", err);
    failPage(err);
    return null;
  }
});

export const getPreOwnedRelatedProducts = cache(async (slug: unknown, preOwnedId?: unknown): Promise<unknown> => {
  // The API needs the listing id (it answers 404 without one); a link without
  // ?preOwnedId= simply has no related products instead of sending "undefined".
  if (!preOwnedId) return [];
  try {
    const endpoint = `/pre-owned-related/${slug}/products?preOwnedId=${preOwnedId}`;
    const result = await fetchPublicAPI(endpoint, {
      tags: ["used-devices", `used-device-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Pre-owned Related Products Fetch Error:", err);
    return [];
  }
});
