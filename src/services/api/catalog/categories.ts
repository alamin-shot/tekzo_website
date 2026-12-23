import { cache } from "react";
import { failPage } from "@/services/api/pageFailure";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "@/services/api/shared";

// ---------- Category tree (nested, for Sell Your Device category select) ----------

export const getCategoryTree = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/category-tree", {
      tags: ["categories"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Category Tree Fetch Error:", err);
    return [];
  }
});

// ---------- Categories ----------

export const getCategories = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/categories", {
      tags: ["categories"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Categories Fetch Error:", err);
    return [];
  }
});

export const getHomeCategories = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/home-categories", {
      tags: ["categories"],
      revalidate: false,
    });
    return result ?? [];
  } catch (err) {
    logFetchError("Home Categories Fetch Error:", err);
    return [];
  }
});

export const getCategoryProducts = cache(async (): Promise<unknown> => {
  try {
    return await fetchPublicAPI("/category-products", {
      tags: ["categories"],
      revalidate: false,
    });
  } catch (err) {
    logFetchError("Category Products Fetch Error:", err);
    return null;
  }
});

// Lightweight — name/banner only, no product list — so the category page's
// hero banner can render before the full paginated product fetch resolves.
export const getCategoryInfo = cache(async (slug: unknown): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI(`/category/${slug}`, {
      tags: ["categories", `category-${slug}`],
      revalidate: false,
    });
    return dataOf(result) ?? null;
  } catch (err) {
    logFetchError("Category Info Fetch Error:", err);
    failPage(err);
    return null;
  }
});
