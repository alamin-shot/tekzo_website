import { useEffect, useRef } from "react";

/**
 * Sets data-in-view on the parent element while it is on screen, so its
 * decorative animations (globals.css) run only when somebody can see them.
 */
export function useMotionInView() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zone = markerRef.current?.parentElement;
    if (!zone) return;
    // A quarter visible: on phones the card's edge peeks into the first screen.
    const observer = new IntersectionObserver(([entry]) => {
      zone.toggleAttribute("data-in-view", entry.isIntersecting);
    }, { threshold: 0.25 });
    observer.observe(zone);
    return () => observer.disconnect();
  }, []);

  return markerRef;
}
