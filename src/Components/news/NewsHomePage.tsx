"use client";

import { AnimatePresence } from "framer-motion";
import { SwiperSlide } from "swiper/react";
import SwiperSlider4 from "../ReuseableComponent/Swiper/SwiperSlider4";

import type { NewsProps } from "@/types/props/content";
import { mapList } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { Modal } from "@/Components/news/NewsHomePage/Modal";
import { NewsCard } from "@/Components/news/NewsHomePage/NewsCard";
import { useNewsHomePage } from "@/Components/news/NewsHomePage/hooks/useNewsHomePage";

export default function NewsHomePage({ newsData }: NewsProps) {
  const { setSelected, selected } = useNewsHomePage();

  return (
    <div className="">
      <div className="max-w-[1400px] mx-auto">
        <SwiperSlider4>
          {mapList(newsData, (news) => (
            <SwiperSlide key={idKey(news)}>
              <NewsCard news={news} onClick={setSelected} />
            </SwiperSlide>
          ))}
        </SwiperSlider4>
      </div>

      <AnimatePresence>
        {nodeOf(selected && (
          <Modal news={selected} onClose={() => setSelected(null)} />
        ))}
      </AnimatePresence>
    </div>
  );
}
