import { fieldsOf, rec, filterList, isList } from "@/lib/json";

// `v.stock === true || v.stock === 1` — throws for a null variant, as before.
export const isInStockVariant = (v: unknown): boolean => {
  const stock = fieldsOf(v).stock;
  return stock === true || stock === 1;
};

// `x.attribute?.id` — throws for a null item, as before.
export const attrIdOf = (item: unknown): unknown => rec(fieldsOf(item).attribute)?.id;

// `x?.variants?.filter(fn)`: undefined for missing variants, throws for a non-array.
export const filterOpt = (list: unknown, fn: (item: unknown) => boolean): unknown[] | undefined =>
  list === null || list === undefined ? undefined : filterList(list, fn);

// `path?.includes(text)` on a string or array value (throws when there is no .includes).
export const includesOpt = (value: unknown, text: string): boolean | undefined => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string" || isList(value)) return value.includes(text);
  throw new TypeError("value.includes is not a function");
};

// Utility function to extract storage capacity and convert to bytes for sorting
export const getStorageInBytes = (storageString: string) => {
  if (!storageString) return -1;

  const match = storageString.match(/(\d+(?:\.\d+)?)\s*(TB|GB|MB)/i);
  if (!match) return -1;

  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();

  switch (unit) {
    case "TB":
      return value * 1024 * 1024 * 1024 * 1024;
    case "GB":
      return value * 1024 * 1024 * 1024;
    case "MB":
      return value * 1024 * 1024;
    default:
      return -1;
  }
};

// Sort variants by storage capacity (largest first) then alphabetically
export const sortVariantsByStorage = (variants: unknown[]) => {
  return variants;
  // return [...variants].sort((a, b) => {
  //   const aStorage = getStorageInBytes(a?.attribute_value || "");
  //   const bStorage = getStorageInBytes(b?.attribute_value || "");

  //   // If both have storage, sort by storage descending
  //   if (aStorage !== -1 && bStorage !== -1) {
  //     return bStorage - aStorage;
  //   }

  //   // If only a has storage, put it first
  //   if (aStorage !== -1) return -1;

  //   // If only b has storage, put it first
  //   if (bStorage !== -1) return 1;

  //   // If neither has storage, sort alphabetically
  //   return (a?.attribute_value || "").localeCompare(b?.attribute_value || "");
  // });
};
