"use client";

import type { SliderProps } from "@/types/props/home";

import React from "react";
import { Swiper } from "swiper/react";

import { Pagination, Navigation } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";

export default function SwiperSlider({ children }: SliderProps) {
  return (
    <div className="relative w-full ">
      <Swiper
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
        className="mySwiper relative [&_.swiper-wrapper]:!flex [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide>*]:!h-full"
        slidesPerView={2}
        breakpoints={{
          640: { spaceBetween: 20 },
          768: { spaceBetween: 25 },
          1024: { spaceBetween: 30 },
        }}
      >
        {children}
      </Swiper>

      {/* Style the pagination absolutely */}
    </div>
  );
}
