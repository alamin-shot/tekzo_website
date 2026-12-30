import { cache } from "react";
import { permanentRedirect } from "next/navigation";
import { isList, rec } from "@/lib/json";
import { safeRedirectPath } from "@/lib/safeRedirect";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "./shared";
export { getHomeNewArrivalProducts, getNewArrivalProducts } from "@/services/api/product/newArrivals";

// ---------- Products ----------

/** For the featured page, which tells "no products" from "no answer". */
export const readFeaturedProducts = cache(async (): Promise<{ products: unknown[]; failed: boolean }> => {
  try {
    const result = await fetchPublicAPI("/featured-products", {
      tags: ["featured-products"],
      revalidate: false,
    });
    const data = dataOf(result);
    return { products: isList(data) ? data : [], failed: false };
  } catch (err) {
    logFetchError("Featured Products Fetch Error:", err);
    return { products: [], failed: true };
  }
});

export const getFeaturedProducts = async (): Promise<unknown[]> => (await readFeaturedProducts()).products;

// regular product page — carries revalidation tags
export const getProduct = cache(async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/product/${slug}`, {
      tags: ["products", `product-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Product Fetch Error:", err);
    // Switched off or deleted: the API names the used page of the model, or its category
    const redirectTo = safeRedirectPath(rec(err)?.redirectTo, "");
    if (redirectTo) permanentRedirect(redirectTo);
    failPage(err);
    return null;
  }
});

// Called from a client component (ProductReview.jsx), so not wrapped in
// cache() — that's a Server Component render-pass dedup, meaningless here.
export const getProductReviews = async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/product/${slug}/reviews`, {
      tags: [`reviews-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Product Reviews Fetch Error:", err);
    return null;
  }
};

export const getRelatedProducts = cache(async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/related/${slug}/products`, {
      tags: ["products", `product-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Related Products Fetch Error:", err);
    return [];
  }
});

