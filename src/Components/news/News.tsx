"use client";

import { AnimatePresence } from "framer-motion";
import { switzer } from "@/lib/fonts";
import Title from "../ReuseableComponent/Title";
import type { NewsProps } from "@/types/props/content";
import { fieldsOf, mapList } from "@/lib/json";
import { keyFrom, nodeOf } from "@/lib/render";

/* ---------- helpers ---------- */

import { NewsCardSkeleton } from "@/Components/news/News/NewsCardSkeleton";
import { Modal } from "@/Components/news/News/Modal";
import { NewsCard } from "@/Components/news/News/NewsCard";
import { useNews } from "@/Components/news/News/hooks/useNews";

/* ---------- section ---------- */

export default function News({ newsData }: NewsProps) {
  const { listLength, setSelected, setSelectedIndex, isLoading, selected, selectedIndex } = useNews({ newsData });

  if (!listLength) {
    return (
      <div className="text-center py-20 text-[#8A8378]">No Blog Found</div>
    );
  }

  const handleSelect = (news: unknown, index: number) => {
    setSelected(news);
    setSelectedIndex(index);
  };

  return (
    <div className={`${switzer.variable} bg-transparent py-6 w-full`}>
      <div className="w-full">
        {/* Masthead */}
        <div className="flex items-end justify-between mb-4 w-full">
          <Title> Latest Stories</Title>
          <div className="hidden sm:block text-[#8A8378] text-xs tracking-wider tabular-nums">
            {String(listLength).padStart(2, "0")} DISPATCHES
          </div>
        </div>

        {/* Dynamic 2-column mobile to 4-column desktop seamless grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 w-full">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <NewsCardSkeleton key={i} />
              ))
            : mapList(newsData, (news, i) => (
                <NewsCard
                  key={keyFrom(fieldsOf(news).id || i)}
                  news={news}
                  index={i}
                  onClick={handleSelect}
                  totalCount={listLength}
                />
              ))}
        </div>
      </div>

      <AnimatePresence>
        {nodeOf(selected && (
          <Modal
            news={selected}
            index={selectedIndex}
            onClose={() => setSelected(null)}
            totalCount={listLength}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
