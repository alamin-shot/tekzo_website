import { findList } from "@/lib/json";

// `careData?.find(fn)`: undefined for nullish data, throws for a non-array.
export const findOpt = (list: unknown, fn: (item: unknown) => boolean): unknown =>
  list === null || list === undefined ? undefined : findList(list, fn);
