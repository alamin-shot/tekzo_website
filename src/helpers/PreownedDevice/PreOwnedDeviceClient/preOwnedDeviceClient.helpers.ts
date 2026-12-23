import { isList, rec, findList, fieldsOf } from "@/lib/json";

// `value.includes(x)` on an API string or array (String#includes stringifies its argument); anything else throws
export const includesAny = (value: unknown, needle: unknown): boolean => {
  if (typeof value === "string") return value.includes(String(needle));
  if (isList(value)) return value.includes(needle);
  throw new TypeError("value.includes is not a function");
};

// `listing?.attributes?.find((a) => a.name === name)` (a null attribute throws, as before)
export const attrByName = (listing: unknown, name: string): unknown => {
  const attrs = rec(listing)?.attributes;
  return attrs === null || attrs === undefined ? undefined : findList(attrs, (a) => fieldsOf(a).name === name);
};
