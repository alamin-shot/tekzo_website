import { startTransition, useEffect, useRef, useState } from "react";

/** About one and a half phone screens: enough time to draw the cards before they are seen. */
const AHEAD = "1200px 0px";

/** `near` turns true, for good, shortly before the element scrolls into view. */
export function useNearScreen(startNear: boolean) {
  const [near, setNear] = useState(startNear);
  const areaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = areaRef.current;
    if (near || !area) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // A transition: a tap or scroll goes first.
      startTransition(() => setNear(true));
    }, { rootMargin: AHEAD });
    observer.observe(area);
    return () => observer.disconnect();
  }, [near]);

  return { areaRef, near };
}
