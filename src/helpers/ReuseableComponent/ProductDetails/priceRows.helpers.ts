import type { PriceTableRow } from "@/types/components/priceTable.types";
import type { JsonRecord } from "@/types/json";
import { isList, rec } from "@/lib/json";

const STORAGE = /\d\s*(GB|TB)\b/i;
const variantsOf = (product: unknown): JsonRecord[] => {
  const variants = rec(product)?.variants;
  return (isList(variants) ? variants : []).map(rec).filter((v): v is JsonRecord => Boolean(v));
};
const colourOf = (variant: JsonRecord): string => String(rec(variant.attribute)?.color ?? "");

/** "8GB/256GB · Nano-SIM": everything that sets the variant apart except its colour. */
function versionOf(variant: JsonRecord): string {
  const values = isList(variant.attribute_values) ? variant.attribute_values.map((value) => String(rec(value)?.value ?? "")) : [];
  return values.filter((value) => value && value !== colourOf(variant)).join(" · ");
}

const statusOf = (variants: JsonRecord[]): string =>
  variants.some((v) => v.stock) ? "In stock" : variants.some((v) => v.is_prebook) ? "Pre-order" : "Out of stock";

/** One row per storage size and price; empty for products without storage (chargers, watches, ...). */
export function storagePriceRows(product: unknown): PriceTableRow[] {
  const rows = new Map<string, { version: string; price: number; variants: JsonRecord[] }>();
  for (const variant of variantsOf(product)) {
    const version = versionOf(variant);
    const price = Math.trunc(Number(variant.final_price));
    if (!STORAGE.test(version) || !(price > 0)) continue;
    const key = `${version}|${price}`;
    const row = rows.get(key) ?? { version, price, variants: [] };
    row.variants.push(variant);
    rows.set(key, row);
  }
  const all = [...rows.entries()];
  return all.sort(([, a], [, b]) => a.price - b.price).map(([key, { version, price, variants }]) => {
    // the same version at two prices: the colour is what differs
    const colours = all.filter(([, row]) => row.version === version).length > 1 ? [...new Set(variants.map(colourOf).filter(Boolean))].join(", ") : "";
    return { key, label: colours ? `${version} (${colours})` : version, price, availability: statusOf(variants) };
  });
}

/** What the picture on the product photo says, in words. Empty when the shop has set none. */
export function versionLabel(product: unknown): string {
  const p = rec(product);
  return [p?.official_warranty && "Official", p?.is_unofficial && "Unofficial", p?.is_chinese && "China version"].filter(Boolean).join(", ");
}

/** Nothing can be bought or pre-ordered. An upcoming product is not sold out. */
export function isSoldOut(product: unknown): boolean {
  const p = rec(product);
  const variants = variantsOf(product);
  return variants.length > 0 && !p?.is_upcoming && !p?.is_prebook && !variants.some((v) => v.stock || v.is_prebook);
}
