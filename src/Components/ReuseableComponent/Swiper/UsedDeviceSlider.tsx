"use client";

import type { SliderProps } from "@/types/props/home";

import { Swiper } from "swiper/react";

import { Pagination, Navigation } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import SkeletonFlashSell from "@/Components/Home/FlashSale/SkeletonFlashSell";
import { useUsedDeviceSlider } from "@/hooks/ReuseableComponent/Swiper/UsedDeviceSlider/useUsedDeviceSlider";

export default function UsedDeviceSlider({ children }: SliderProps) {
  const { isLoaded, setIsLoaded } = useUsedDeviceSlider();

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
          pagination={{ clickable: true }}
          navigation={false}
          modules={[QuietAutoplay, Pagination, Navigation]}
          className="mySwiper relative [&_.swiper-wrapper]:!flex [&_.swiper-wrapper]:!items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide>*]:!h-full"
          onInit={() => setIsLoaded(true)}
          slidesPerView={2}
          touchEventsTarget="container"
          preventClicksPropagation={false}
          preventClicks={false}
          allowTouchMove={true}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          }}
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
