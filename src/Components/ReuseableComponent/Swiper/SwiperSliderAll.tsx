"use client";

import type { SliderProps } from "@/types/props/home";

import React from "react";
import { Swiper } from "swiper/react";

import { FreeMode } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";

export default function SwiperSliderAll({ children }: SliderProps) {
  return (
    <div className="relative w-full overflow-x-hidden my-mt">
      <Swiper
        loop={true}
        speed={6000}
        allowTouchMove={true}
        grabCursor={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        freeMode={true}
        slidesPerView={1.3}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1.3, spaceBetween: 15 },
          768: { slidesPerView: 2.5, spaceBetween: 20 },
          1024: { slidesPerView: 3.5, spaceBetween: 30 },
        }}
        modules={[QuietAutoplay, FreeMode]}
        className="mySwiper marquee-swiper"
      >
        {children}
      </Swiper>
    </div>
  );
}
