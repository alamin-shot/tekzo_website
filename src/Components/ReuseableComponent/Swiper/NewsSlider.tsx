"use client";

import type { CssVarStyle, SliderProps } from "@/types/props/home";

// Same inline style as before; typed so the CSS custom property is allowed.
const wrapperStyle: CssVarStyle = {
  "--swiper-wrapper-display": "flex",
};

import { Swiper } from "swiper/react";

import { Navigation } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import SkeletonFlashSell from "@/Components/Home/FlashSale/SkeletonFlashSell";
import { useNewsSlider } from "@/hooks/ReuseableComponent/Swiper/NewsSlider/useNewsSlider";

export default function NewsSlider({ children }: SliderProps) {
  const { isLoaded, setIsLoaded } = useNewsSlider();

  return (
    <div className="relative w-full">
      {/* Swiper always in DOM — defines the outer height so nothing shifts */}
      <div
        className={`w-full transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <Swiper
          spaceBetween={15}
          speed={1000}
          centeredSlides={false}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={false}
          modules={[QuietAutoplay, Navigation]}
          className="mySwiper relative [&_.swiper-wrapper]:!flex [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide>*]:!h-full"
          onInit={() => setIsLoaded(true)}
          slidesPerView={2}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 25,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
          style={wrapperStyle}
        >
          {children}
        </Swiper>
      </div>

      {/* Skeleton overlays absolutely — removed from DOM once Swiper is ready */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10">
          <SkeletonFlashSell />
        </div>
      )}
    </div>
  );
}
