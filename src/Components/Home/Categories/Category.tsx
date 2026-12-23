"use client";

import { SwiperSlide } from "swiper/react";
import LazySwiper from "@/Components/ReuseableComponent/Swiper/LazySwiper";
import { Autoplay, Pagination } from "swiper/modules";
import type { CategorySliderProps } from "@/types/props/home";
import { rec } from "@/lib/json";
import { keyFrom } from "@/lib/render";
import { CategoryCard } from "@/Components/Home/Categories/Category/CategoryCard";
import { useCategory } from "@/Components/Home/Categories/Category/hooks/useCategory";

const Category = ({ categoriesData = [] }: CategorySliderProps) => {
  const { slides, mounted } = useCategory({ categoriesData });

  if (!slides.length) return null;

  // Render first slide during SSR / initial paint; mount the rest after hydration
  const visibleSlides = mounted ? slides : slides.slice(0, 1);

  return (
    <div className="relative w-full overflow-hidden circle-pagination-container pt-2 pb-2">
      <LazySwiper
        modules={[Autoplay, Pagination]}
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
                <CategoryCard key={keyFrom(rec(item)?.id || rec(item)?.slug)} item={item} />
              ))}
            </div>
          </SwiperSlide>
        ))}
      </LazySwiper>
    </div>
  );
};

export default Category;
