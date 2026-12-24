"use client";

import { SwiperSlide } from "swiper/react";
import LazySwiper from "@/Components/ReuseableComponent/Swiper/LazySwiper";
import { Pagination } from "swiper/modules";
import { QuietAutoplay } from "@/lib/swiper/quietAutoplay";
import type { BrandSliderProps } from "@/types/props/home";
import { rec } from "@/lib/json";
import { keyFrom } from "@/lib/render";
import { BrandCard } from "@/Components/Home/Brands/Brand/BrandCard";
import { useBrand } from "@/hooks/Home/Brands/Brand/useBrand";

const Brand = ({ brandsData = [] }: BrandSliderProps) => {
  const { slides, mounted, containerRef } = useBrand({ brandsData });

  if (!slides.length) return null;

  // Render first slide during SSR / initial paint; mount the rest near the viewport
  const visibleSlides = mounted ? slides : slides.slice(0, 1);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden circle-pagination-container pt-2 pb-2">
      <LazySwiper
        modules={[QuietAutoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={20}
        speed={650}
        rewind={true}
        grabCursor={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
        }}
        className="pb-1 !overflow-visible"
      >
        {visibleSlides.map((slideItems, slideIndex) => (
          <SwiperSlide key={slideIndex}>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2.5 sm:gap-3 md:gap-3.5 xl:gap-4 items-start">
              {slideItems.map((item) => (
                <BrandCard key={keyFrom(rec(item)?.id || rec(item)?.slug)} item={item} />
              ))}
            </div>
          </SwiperSlide>
        ))}
      </LazySwiper>
    </div>
  );
};

export default Brand;
