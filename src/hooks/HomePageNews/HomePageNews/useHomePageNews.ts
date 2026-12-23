import { useState } from "react";
import { lengthOf } from "@/lib/json";

interface UseHomePageNewsParams {
  newsData: unknown;
}

export function useHomePageNews({ newsData }: UseHomePageNewsParams) {
  const [selected, setSelected] = useState<unknown>(null);
  const isLoading = !newsData || lengthOf(newsData) === 0;

  // `newsData.length` threw for a missing list (after isLoading); kept.
  if (newsData === null || newsData === undefined) throw new TypeError("Cannot read properties of undefined (reading 'length')");

  return { isLoading, setSelected, selected };
}
