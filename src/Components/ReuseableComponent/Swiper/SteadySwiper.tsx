"use client";

import { Children } from "react";
import type { SteadySwiperProps } from "@/types/props/home";
import { useSteadySwiper } from "@/hooks/ReuseableComponent/Swiper/SteadySwiper/useSteadySwiper";

// A slider for the first screen. The slides are plain HTML from the server, and
// CSS must already give them their final width (one per view needs nothing).
// After the page has loaded, Swiper attaches to those same elements. <Swiper>
// from swiper/react measures the page while React is still starting up, about
// 80 ms that a first tap had to wait for (INP).
export default function SteadySwiper({ options, className = "", children }: SteadySwiperProps) {
  const { containerRef, paginationRef } = useSteadySwiper(options, Children.count(children));

  return (
    <div ref={containerRef} className={`swiper ${className}`}>
      <div className="swiper-wrapper">{children}</div>
      <div ref={paginationRef} className="swiper-pagination" />
    </div>
  );
}
