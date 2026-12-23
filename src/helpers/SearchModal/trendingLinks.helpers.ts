import { isList, rec } from "@/lib/json";

// /home-categories may arrive as a bare array or wrapped in { data: [...] };
// anything else renders no categories instead of crashing on .map().
export const toCategoryList = (homeCat: unknown): unknown[] => {
  const data = rec(homeCat)?.data;
  return isList(homeCat) ? homeCat : isList(data) ? data : [];
};
