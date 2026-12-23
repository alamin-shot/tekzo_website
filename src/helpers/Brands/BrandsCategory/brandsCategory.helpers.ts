import { getAllBrands } from "@/services/api";
import { rec, isList } from "@/lib/json";

export async function getBrandsData() {
  try {
    const result = await getAllBrands();

    const data = rec(result)?.data;
    if (data) {
      return {
        brands: rec(data)?.brands || [],
        seoData: rec(data)?.seoData || {},
      };
    }
    if (isList(result)) return { brands: result, seoData: {} };
    return { brands: [], seoData: {} };
  } catch (error) {
    console.error("Brands Fetch Error:", error);
    return { brands: [], seoData: {} };
  }
}
