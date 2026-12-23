import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "./shared";
export { getHomeNewArrivalProducts, getNewArrivalProducts } from "@/services/api/product/newArrivals";

// ---------- Products ----------

export const getFeaturedProducts = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/featured-products", {
      tags: ["featured-products"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Featured Products Fetch Error:", err);
    return [];
  }
});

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

