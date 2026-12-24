import { useState, useEffect, useMemo, useRef } from "react";
import { isList } from "@/lib/json";

interface UseBrandParams {
  brandsData: unknown;
}

export function useBrand({ brandsData }: UseBrandParams) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // The first slide comes with the page; the other ~100 brands are added when
  // the visitor scrolls near them.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setMounted(true);
      observer.disconnect();
    }, { rootMargin: "600px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Group brands into chunks of 8 (8 items per slide on both mobile and desktop)
  const slides = useMemo(() => {
    const items: unknown[] = isList(brandsData) ? brandsData : [];
    const chunks: unknown[][] = [];
    for (let i = 0; i < items.length; i += 8) {
      chunks.push(items.slice(i, i + 8));
    }
    return chunks;
  }, [brandsData]);

  return { slides, mounted, containerRef };
}
