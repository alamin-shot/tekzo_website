"use client";

import { AnimatePresence } from "framer-motion";
import { SwiperSlide } from "swiper/react";
import NewsSlider from "../ReuseableComponent/Swiper/NewsSlider";

import type { HomePageNewsProps } from "@/types/props/home";
import { lengthOf, mapList } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { NewsCardSkeleton } from "@/Components/HomePageNews/NewsCardSkeleton";
import { Modal } from "@/Components/HomePageNews/Modal";
import { NewsCard } from "@/Components/HomePageNews/NewsCard";
import { useHomePageNews } from "@/Components/HomePageNews/HomePageNews/hooks/useHomePageNews";

export default function HomePageNews({ newsData }: HomePageNewsProps) {
  const { isLoading, setSelected, selected } = useHomePageNews({ newsData });
  if (!lengthOf(newsData)) {
    return <div className="text-center py-20 text-gray-500">No Blog Found</div>;
  }

  return (
    <div className="">
      <div className="">
        <div className="">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <NewsCardSkeleton key={i} />
            ))
          ) : (
            <AnimatePresence>
              <NewsSlider>
                {mapList(newsData, (news) => (
                  <SwiperSlide key={idKey(news)}>
                    <NewsCard news={news} onClick={setSelected} />
                  </SwiperSlide>
                ))}
              </NewsSlider>
            </AnimatePresence>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <Modal news={selected} onClose={() => setSelected(null)} />
        ) : (
          nodeOf(selected)
        )}
      </AnimatePresence>
    </div>
  );
}
