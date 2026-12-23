import { useMemo } from "react";
import { rec, spreadList } from "@/lib/json";

export function useShopProducts(shopProducts: unknown): unknown[] {
  // The API returns the list already sorted (sold-out last on price sorts):
  // re-sorting here would mix sold-out items back in.
  const data = rec(shopProducts)?.data;
  return useMemo(() => (data ? spreadList(data) : []), [data]);
}
