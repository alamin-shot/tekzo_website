import { fieldsOf, rec, isList, findList, filterList } from "@/lib/json";

// `v.stock === true || v.stock === 1` / `v.attribute?.id` — throw for a null variant, as before.
export const isInStockVariant = (v: unknown): boolean => {
  const stock = fieldsOf(v).stock;
  return stock === true || stock === 1;
};

export const attrIdOf = (item: unknown): unknown => rec(fieldsOf(item).attribute)?.id;

// `value.includes(text)` (no optional chaining): strings and arrays; anything else throws.
export const includesStrict = (value: unknown, text: string): boolean => {
  if (typeof value === "string" || isList(value)) return value.includes(text);
  throw new TypeError("value.includes is not a function");
};

// `list?.method(fn)`: undefined for a nullish list, throws for a non-array.
export const someOpt = (list: unknown, fn: (item: unknown) => boolean): boolean | undefined => {
  if (list === null || list === undefined) return undefined;
  if (!isList(list)) throw new TypeError("value.some is not a function");
  return list.some(fn);
};

export const findOpt = (list: unknown, fn: (item: unknown) => boolean): unknown =>
  list === null || list === undefined ? undefined : findList(list, fn);

export const filterOpt = (list: unknown, fn: (item: unknown) => boolean): unknown[] | undefined =>
  list === null || list === undefined ? undefined : filterList(list, fn);
