import { useMemo } from "react";
import { useAfterLoad } from "@/hooks/useAfterLoad";
import { isList } from "@/lib/json";

interface UseCategoryParams {
  categoriesData: unknown;
}

export function useCategory({ categoriesData }: UseCategoryParams) {
  // The rest of the slides are added once the page has loaded.
  const mounted = useAfterLoad();

  // Group categories into chunks of 8 (8 items per slide on both mobile and desktop)
  const slides = useMemo(() => {
    const items: unknown[] = isList(categoriesData) ? categoriesData : [];
    const chunks: unknown[][] = [];
    for (let i = 0; i < items.length; i += 8) {
      chunks.push(items.slice(i, i + 8));
    }
    return chunks;
  }, [categoriesData]);

  return { slides, mounted };
}
