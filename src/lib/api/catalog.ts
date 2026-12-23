import { cache } from "react";
import fetchPublicAPI from "@/lib/http/fetchPublicAPI";
import { dataOf, logFetchError } from "./shared";
export { getCategoryProductsBySlug } from "@/lib/api/catalog/categoryProducts";
export { getCategoryTree, getCategories, getHomeCategories, getCategoryProducts, getCategoryInfo } from "@/lib/api/catalog/categories";
export { getAllBrands, getBrands, getBrandProducts } from "@/lib/api/catalog/brands";

// ---------- Sliders ----------

export const getSliders = cache(async (): Promise<unknown> => {
  try {
    const result = await fetchPublicAPI("/sliders", {
      tags: ["sliders"],
      revalidate: false,
    });
    return dataOf(result) ?? [];
  } catch (err) {
    logFetchError("Sliders Fetch Error:", err);
    return [];
  }
});

