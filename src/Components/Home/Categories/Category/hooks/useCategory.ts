import { useState, useEffect, useMemo } from "react";
import { isList } from "@/lib/json";

interface UseCategoryParams {
  categoriesData: unknown;
}

export function useCategory({ categoriesData }: UseCategoryParams) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Mount the rest of the slides during idle time after initial paint/hydration
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(() => setMounted(true), { timeout: 2000 });
      return () => cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(timer);
  }, []);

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
