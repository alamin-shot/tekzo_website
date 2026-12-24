"use client";

import type { SliderProps } from "@/types/props/home";
import type { SwiperOptions } from "swiper/types";
import { Pagination } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import SteadySwiper from "./SteadySwiper";

const OPTIONS: SwiperOptions = {
  modules: [QuietAutoplay, Pagination],
  slidesPerView: 2,
  spaceBetween: 15,
  speed: 1000,
  autoplay: { delay: 4000, disableOnInteraction: false },
  breakpoints: {
    640: { slidesPerView: 2, spaceBetween: 20 },
    768: { slidesPerView: 2, spaceBetween: 25 },
    1024: { slidesPerView: 3, spaceBetween: 30 },
  },
};

// Shown straight from the server HTML: `.slides-2-3` (theme.css) gives the slides
// their final width before Swiper starts, so nothing jumps and no skeleton is needed.
export default function SwiperSlider3({ children }: SliderProps) {
  return (
    <div className="relative w-full">
      <SteadySwiper
        options={OPTIONS}
        className="mySwiper slides-2-3 relative [&_.swiper-wrapper]:!flex [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide>*]:!h-full"
      >
        {children}
      </SteadySwiper>
    </div>
  );
}
