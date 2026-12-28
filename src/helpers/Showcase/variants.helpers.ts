import { isInStockFlag } from "@/helpers/stock";
import { isList, rec } from "@/lib/json";
import type { JsonRecord } from "@/types/json";

/** The variants of a full product that can be bought now. */
export function buyableVariants(product: JsonRecord): JsonRecord[] {
  return variantsOf(product).filter((variant) => isInStockFlag(variant.stock));
}

export function variantsOf(product: JsonRecord | null): JsonRecord[] {
  const { variants } = product ?? {};
  return isList(variants) ? variants.map(rec).filter((variant) => variant !== undefined) : [];
}

/** The variant to start with: one that can be bought, else the first. */
export const firstVariant = (product: JsonRecord): JsonRecord | undefined => buyableVariants(product)[0] ?? variantsOf(product)[0];
