import type { PriceTableRow } from "@/types/components/priceTable.types";
import { isList, rec } from "@/lib/json";

/** One row per used model on sale, from GET /pre-owneds/grouped. */
export function usedPriceRows(groups: unknown): PriceTableRow[] {
  return (isList(groups) ? groups : []).flatMap((entry) => {
    const group = rec(entry);
    const product = rec(group?.product);
    const available = Number(group?.total_available) || 0;
    const prices = (isList(group?.preOwneds) ? group.preOwneds : []).map((unit) => Math.trunc(Number(rec(unit)?.final_price))).filter((price) => price > 0);
    if (!product?.slug || !product.name || available < 1 || prices.length === 0) return [];
    const slug = String(product.slug);
    return [{ key: slug, label: String(product.name), href: `/used-device/${slug}`, price: Math.min(...prices), availability: String(available) }];
  });
}
