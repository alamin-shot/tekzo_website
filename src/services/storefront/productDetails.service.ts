import { rec } from "@/lib/json";
import { fetchProductResponse } from "@/services/storefront/public.service";
import type { JsonRecord } from "@/types/json";

/** A full product with its variants, read by the browser. Throws when it can't be read. */
export async function getProductDetails(slug: string, signal?: AbortSignal): Promise<JsonRecord> {
  const response = await fetchProductResponse(encodeURIComponent(slug), { signal });
  if (!response.ok) throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
  const product = rec(rec(await response.json())?.data);
  if (!product) throw new Error("The product answer is empty");
  return product;
}
