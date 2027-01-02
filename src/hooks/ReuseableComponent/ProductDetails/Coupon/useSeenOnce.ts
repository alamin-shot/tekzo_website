import { useEffect, useRef, useState } from "react";

/** True from the first moment the element is fully on screen. */
export function useSeenOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { threshold: 1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}
