import { useState, useRef, useLayoutEffect, useEffect } from "react";

interface UseLazySwiperParams {
  rootMargin: string;
}

export function useLazySwiper({ rootMargin }: UseLazySwiperParams) {
  const [active, setActive] = useState(false);
  const placeholderRef = useRef<HTMLDivElement>(null);

  // A carousel that is already within range at mount activates before the
  // browser paints (layout effect), exactly as when Swiper mounted directly.
  // Activating it from the IntersectionObserver callback instead would let
  // one frame paint the un-initialized layout (e.g. full-width slides where
  // slidesPerView is 2) and then shift — a visible layout shift (CLS).
  useLayoutEffect(() => {
    const el = placeholderRef.current;
    if (!el) return;
    // Inside a DeferredSection the browser hasn't laid out yet: it is far away,
    // and measuring it would force that layout.
    if (el.checkVisibility?.({ contentVisibilityAuto: true }) === false) return;
    const margin = parseInt(rootMargin, 10) || 0;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight + margin && r.bottom > -margin) {
      setActive(true);
    }
    // Mount-only: later visibility changes are handled by the observer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (active) return;
    const el = placeholderRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          setActive(true);
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active, rootMargin]);

  return { active, placeholderRef };
}
