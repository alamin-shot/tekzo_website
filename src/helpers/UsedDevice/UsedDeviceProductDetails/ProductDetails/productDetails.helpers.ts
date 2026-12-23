import { fieldsOf, rec, filterList, isList, lengthOpt, itemAt } from "@/lib/json";

// `v.stock === true || v.stock === 1` / `x.attribute?.id` — throw for a null item, as before.
export const isInStockVariant = (v: unknown): boolean => {
  const stock = fieldsOf(v).stock;
  return stock === true || stock === 1;
};

export const attrIdOf = (item: unknown): unknown => rec(fieldsOf(item).attribute)?.id;

// `list?.filter(fn)`: undefined for a nullish list, throws for a non-array.
export const filterOpt = (list: unknown, fn: (item: unknown) => boolean): unknown[] | undefined =>
  list === null || list === undefined ? undefined : filterList(list, fn);

// `path?.includes(text)` on a string or array (throws when there is no .includes).
export const includesOpt = (value: unknown, text: string): boolean | undefined => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string" || isList(value)) return value.includes(text);
  throw new TypeError("value.includes is not a function");
};

export function getDefaultVariant(productDetails: unknown): unknown {
  if (!lengthOpt(rec(productDetails)?.variants)) return null;
  const inStock = filterList(fieldsOf(productDetails).variants, isInStockVariant);
  return inStock.length > 0 ? inStock[0] : itemAt(fieldsOf(productDetails).variants, 0);
}
