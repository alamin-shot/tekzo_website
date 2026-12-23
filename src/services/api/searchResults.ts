import type { SearchParamsRecord } from "@/types/route";
import { setIf } from "@/services/api/shared";
import { rec } from "@/lib/json";
import { withReadTimeout } from "@/lib/http/readTimeout";

export async function getSearchProducts(params: SearchParamsRecord) {
  try {
    const query = new URLSearchParams();

    setIf(query, "query", params.query);
    setIf(query, "page", params.page);
    setIf(query, "min_price", params.min_price);
    setIf(query, "max_price", params.max_price);
    setIf(query, "sort_by", params.sort_by);
    setIf(query, "brand", params.brand);
    setIf(query, "category", params.category);
    setIf(query, "stock", params.stock);

    const res = await withReadTimeout(
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/search?${query.toString()}`, {
        headers: {
          Accept: "application/json",
          ...(process.env.INTERNAL_API_TOKEN && { "X-Internal-Token": process.env.INTERNAL_API_TOKEN }),
        },
        cache: "no-store",
      }),
    );

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data: unknown = await res.json();

    // Normalise: API may return { data: { products: {...}, seoData: {...} } }
    // or { data: { data: [...], pagination: {...} } } — handle both shapes
    const inner = rec(data)?.data;
    const innerRec = rec(inner);
    if (innerRec?.products) {
      return { products: innerRec.products, seoData: innerRec.seoData || null };
    }
    // Flat shape: data itself is the paginated products object
    return { products: inner || data, seoData: null };
  } catch (err) {
    console.error("Search fetch error:", err);
    return { products: null, seoData: null };
  }
}
