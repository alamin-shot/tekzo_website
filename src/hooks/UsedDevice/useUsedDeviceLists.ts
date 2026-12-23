import { useMemo } from "react";
import { spreadList } from "@/lib/json";
import type { UsedDeviceClientProps } from "@/types/props/product";

export function useUsedDeviceLists(initialProducts: UsedDeviceClientProps["initialProducts"]) {
  // Every filter (brand, category, search, price, stock, sort) is applied
  // server-side by /pre-owneds; the list arrives already filtered and paged.
  const products = useMemo(() => spreadList(initialProducts || []), [initialProducts]);

  // 1. Calculate the split point (50% of products)
  // 2. Ensure the split point is a multiple of 4 so the grid rows are full
  const halfCount = Math.floor(products.length / 2);
  const splitPoint = Math.max(4, halfCount - (halfCount % 4));

  const firstHalf = products.slice(0, splitPoint);
  const secondHalf = products.slice(splitPoint);

  return { products, firstHalf, secondHalf };
}
