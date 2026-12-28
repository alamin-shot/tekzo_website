import { useEffect, useRef, useState } from "react";
import type { ScaleSet } from "@/types/components/FeaturedProducts/featuredPage.types";

export type ScaleSide = 0 | 1;

/** The two products on the plates, and which plate the picker is open for. */
export function useScale({ start }: Pick<ScaleSet, "start">) {
  const ref = useRef<HTMLElement>(null);
  const [slugs, setSlugs] = useState<[string, string]>([start[0].slug, start[1].slug]);
  const [picking, setPicking] = useState<ScaleSide | null>(null);
  /** Level until it is on the screen, so people see it tip. */
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsSeen(true);
      watcher.disconnect();
    }, { threshold: 0.35 });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  const put = (side: ScaleSide, slug: string) => {
    setSlugs(([left, right]) => (side === 0 ? [slug, right] : [left, slug]));
    setPicking(null);
  };

  return { ref, slugs, picking, setPicking, put, isSeen };
}
