import { cache } from "react";
import fetchPublicAPI from "@/services/http/fetchPublicAPI";
import { dataOf, logFetchError } from "./shared";
export { getCategoryProductsBySlug } from "@/services/api/catalog/categoryProducts";
export { getCategoryTree, getCategories, getHomeCategories, getCategoryProducts, getCategoryInfo } from "@/services/api/catalog/categories";
export { getAllBrands, getBrands, getBrandProducts } from "@/services/api/catalog/brands";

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

