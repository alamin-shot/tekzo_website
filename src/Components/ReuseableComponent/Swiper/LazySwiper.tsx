"use client";

import { Swiper } from "swiper/react";
import type { LazySwiperProps } from "@/types/props/home";
import { useLazySwiper } from "@/hooks/ReuseableComponent/Swiper/LazySwiper/useLazySwiper";
import { needs } from "@/helpers/ReuseableComponent/Swiper/lazySwiper.helpers";

// Drop-in replacement for <Swiper> for carousels that are usually below the
// fold. Until the carousel comes within `rootMargin` of the viewport it
// renders the exact markup Swiper itself renders before it initializes
// (div.swiper > div.swiper-wrapper > slides, plus the empty pagination /
// navigation / scrollbar containers), so SSR HTML and what users see before
// that point are unchanged. Swiper JS then mounts and initializes as before.
//
// Why: every Swiper measures layout when it initializes (clientWidth,
// getComputedStyle, breakpoints), which forces reflows and long tasks during
// hydration — exactly when early taps happen (INP) and what Lighthouse
// counts as TBT. Off-screen carousels now pay that cost only when needed.
//
// Note: Swiper React always calls swiper.init() on mount, so `init={false}`
// can't be used for this; the component itself has to mount later.

export default function LazySwiper({ rootMargin = "250px 0px", children, className, style, ...swiperProps }: LazySwiperProps) {
  const { active, placeholderRef } = useLazySwiper({ rootMargin });

  if (active) {
    return (
      <Swiper className={className} style={style} {...swiperProps}>
        {children}
      </Swiper>
    );
  }

  return (
    <div ref={placeholderRef} className={`swiper${className ? ` ${className}` : ""}`} style={style}>
      <div className="swiper-wrapper">{children}</div>
      {needs(swiperProps.navigation, ["nextEl", "prevEl"]) && (
        <>
          <div className="swiper-button-prev" />
          <div className="swiper-button-next" />
        </>
      )}
      {needs(swiperProps.scrollbar, ["el"]) && <div className="swiper-scrollbar" />}
      {needs(swiperProps.pagination, ["el"]) && <div className="swiper-pagination" />}
    </div>
  );
}
