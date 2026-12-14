"use client";

import { SwiperSlide } from "swiper/react";
import SwiperSlider22 from "@/Components/ReuseableComponent/Swiper/SwiperSlider22";
import FlashDealCard from "./FlashDealCard";
import type { HomeSectionProps } from "@/types/props/home";
import { lengthOf, mapList, rec } from "@/lib/json";
import { idKey } from "@/lib/render";

// The hero card takes the left column from lg up, so three cards fit beside it.
const BREAKPOINTS = {
  640: { slidesPerView: 2, spaceBetween: 16 },
  768: { slidesPerView: 3, spaceBetween: 18 },
  1280: { slidesPerView: 3, spaceBetween: 20 },
};

const discountOf = (entry: unknown) => {
  const p = rec(entry);
  const reg = Number(p?.regular_price) || 0;
  const fin = Number(p?.final_price) || 0;
  return reg > fin && fin > 0 ? (reg - fin) / reg : 0;
};

const FlashSaleSliders = ({ products }: HomeSectionProps) => {
  if (!products || lengthOf(products) === 0) {
    return <p className="text-center text-gray-500 py-8">No flash sale products available.</p>;
  }

  // "Highest discount" ribbon: the product with the biggest real % off.
  let topIndex = -1;
  let top = 0;
  mapList(products, (entry, i) => {
    const d = discountOf(entry);
    if (d > top) {
      top = d;
      topIndex = i;
    }
    return null;
  });

  return (
    <SwiperSlider22 breakpoints={BREAKPOINTS}>
      {mapList(products, (entry, i) => (
        <SwiperSlide key={idKey(entry)}>
          <FlashDealCard product={entry} star={i === 0} topDiscount={i === topIndex} />
        </SwiperSlide>
      ))}
    </SwiperSlider22>
  );
};

export default FlashSaleSliders;
