"use client";

import type { SliderProps } from "@/types/props/home";
import type { SwiperOptions } from "swiper/types";
import { Pagination } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import SteadySwiper from "./SteadySwiper";

const OPTIONS: SwiperOptions = {
  modules: [QuietAutoplay, Pagination],
  slidesPerView: 1,
  spaceBetween: 15,
  speed: 1000,
  autoplay: { delay: 4500, disableOnInteraction: false },
};

export default function SwiperSliderHome({ children }: SliderProps) {
  return (
    <div className="relative w-full rounded-2xl lg:rounded-[40px] overflow-hidden ">
      <SteadySwiper options={OPTIONS} className="mySwiper relative">{children}</SteadySwiper>
    </div>
  );
}
