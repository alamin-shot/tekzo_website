import { getCategoryProducts } from "@/services/api";
import { rec, isList, lowerOpt, fieldsOf } from "@/lib/json";

export async function getCatProducts() {
  const result = await getCategoryProducts();
  const data = rec(result)?.data;
  if (data) {
    return {
      categories: rec(data)?.categories || [],
      seoData: rec(data)?.seoData || {},
    };
  }
  if (isList(result)) return { categories: result, seoData: {} };
  return { categories: [], seoData: {} };
}

// `value?.some(fn)`: null/undefined → undefined; a non-array threw (no .some); kept.
export const someOpt = (value: unknown, fn: (item: unknown) => unknown): boolean | undefined => {
  if (value === null || value === undefined) return undefined;
  if (!isList(value)) throw new TypeError("value.some is not a function");
  return value.some(fn);
};

// `x?.toLowerCase().includes(query)` (undefined when x is nullish; throws for a non-string)
export const includesOpt = (value: unknown, query: string): boolean | undefined => lowerOpt(value)?.includes(query);

// `product.name?.… || product.brand?.name?.…` — throws for a null product, as before.
export const productMatches = (product: unknown, query: string): boolean | undefined => {
  const { name, brand } = fieldsOf(product);
  return includesOpt(name, query) || includesOpt(rec(brand)?.name, query);
};
