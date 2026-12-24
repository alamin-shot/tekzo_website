"use client";

import type { SliderProps } from "@/types/props/home";

import LazySwiper from "./LazySwiper";

import { Pagination, Navigation } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import SkeletonFlashSell from "@/Components/Home/FlashSale/SkeletonFlashSell";
import { useSwiperSlider44 } from "@/hooks/ReuseableComponent/Swiper/SwiperSlider44/useSwiperSlider44";

export default function SwiperSlider44({ children }: SliderProps) {
  const { isLoaded, setIsLoaded } = useSwiperSlider44();

  return (
    <div className="relative w-full">
      {/* 1. Show skeleton ONLY while loading, on top of the slider: it is taller */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 overflow-hidden">
          <SkeletonFlashSell />
        </div>
      )}

      {/* 2. Invisible at first but keeps its height, so nothing moves when it starts */}
      <div
        className={`w-full transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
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
          className="mySwiper slides-2-4 relative [&_.swiper-wrapper]:!flex [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide>*]:!h-full"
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
        >
          {children}
        </LazySwiper>
      </div>

      {/* Style the pagination absolutely */}
    </div>
  );
}
