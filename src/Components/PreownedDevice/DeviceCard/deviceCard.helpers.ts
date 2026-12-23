import { findList, rec, fieldsOf } from "@/lib/json";

// `x.attributes.find(fn)` behind `listing?.` — undefined for a nullish listing, throws without attributes
export const attrsFind = (listing: unknown, fn: (a: unknown) => boolean): unknown =>
  listing === null || listing === undefined ? undefined : findList(rec(listing)?.attributes, fn);

// `a.name` — throws for a null attribute, as before
export const attrName = (a: unknown): unknown => fieldsOf(a).name;
