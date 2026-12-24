"use client";

import type { SliderProps } from "@/types/props/home";

import LazySwiper from "./LazySwiper";

import { Pagination, Navigation } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import SkeletonFlashSell from "@/Components/Home/FlashSale/SkeletonFlashSell";
import { useSwiperSlider22 } from "@/hooks/ReuseableComponent/Swiper/SwiperSlider22/useSwiperSlider22";

const DEFAULT_BREAKPOINTS: SliderProps["breakpoints"] = {
  640: { slidesPerView: 2, spaceBetween: 20 },
  768: { slidesPerView: 4, spaceBetween: 25 },
  1024: { slidesPerView: 4, spaceBetween: 30 },
};

export default function SwiperSlider22({ children, breakpoints = DEFAULT_BREAKPOINTS, slidesClass = "slides-2-4" }: SliderProps) {
  const { isLoaded, setIsLoaded } = useSwiperSlider22();

  return (
    <div className="relative w-full">
      {/* 1. Skeleton Loader: overlays the swiper (doesn't affect layout height) */}
      {!isLoaded && (
        <div className="absolute inset-0">
          <SkeletonFlashSell></SkeletonFlashSell>
        </div>
      )}

      {/* 2. Swiper Container: stays in normal flow (real height) the whole
         time so the page never collapses/re-expands around it — only its
         opacity toggles once initialized. */}
      <div
        className={`w-full transition-opacity duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <LazySwiper
          spaceBetween={15}
          speed={1000}
          centeredSlides={false}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={false}
          modules={[QuietAutoplay, Pagination, Navigation]}
          onInit={() => setIsLoaded(true)}
          className={`mySwiper22 ${slidesClass} relative [&_.swiper-wrapper]:!flex [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide>*]:!h-full`}
          slidesPerView={2}
          breakpoints={breakpoints}
        >
          {children}
        </LazySwiper>
      </div>
    </div>
  );
}
