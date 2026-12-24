import { useEffect, useRef } from "react";
import Swiper from "swiper";
import type { SwiperOptions } from "swiper/types";
import { useAfterLoad } from "@/hooks/useAfterLoad";

/** Starts Swiper on the returned elements once the page has loaded; `slideCount` tells it when slides were added. */
export function useSteadySwiper(options: SwiperOptions, slideCount: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<Swiper | null>(null);
  const optionsRef = useRef(options); // read once, when the slider starts
  const isLoaded = useAfterLoad();

  useEffect(() => {
    if (!isLoaded || !containerRef.current) return;
    const swiper = new Swiper(containerRef.current, {
      ...optionsRef.current,
      pagination: { clickable: true, el: paginationRef.current },
    });
    swiperRef.current = swiper;
    return () => {
      swiperRef.current = null;
      swiper.destroy(true, false);
    };
  }, [isLoaded]);

  useEffect(() => {
    swiperRef.current?.update();
  }, [slideCount]);

  return { containerRef, paginationRef };
}
