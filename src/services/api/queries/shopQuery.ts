import type { SearchParamsRecord } from "@/types/route";
import { setIf } from "@/services/api/shared";

// `if (params.x) query.set("x", params.x)` — setIf does exactly this
export function buildShopQuery(params: SearchParamsRecord) {
  const query = new URLSearchParams();
  setIf(query, "page", params.page);
  setIf(query, "min_price", params.min_price);
  setIf(query, "max_price", params.max_price);
  setIf(query, "sort_by", params.sort_by);
  setIf(query, "brand", params.brand);
  setIf(query, "category", params.category);
  setIf(query, "stock", params.stock);
  setIf(query, "search", params.search);
  return query.toString();
}
