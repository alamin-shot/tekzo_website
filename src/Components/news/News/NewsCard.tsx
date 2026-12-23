import type { NewsCardProps } from "@/types/props/content";
import { fieldsOf } from "@/lib/json";
import { formatDate } from "@/helpers/news/News/news.helpers";
import { motion } from "framer-motion";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import { Calendar, ArrowRight } from "lucide-react";
import { formatHtml } from "@/helpers/formatHtml";

/* ---------- card ---------- */

export function NewsCard({ news: entry, index, onClick, totalCount }: NewsCardProps) {
  // `news.created_at` threw for a null item; fieldsOf keeps that.
  const news = fieldsOf(entry);
  const publishedDate = formatDate(news.created_at);
  const dispatchNo = String(Number(totalCount) - index).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={() => onClick(entry, index)}
      className="group cursor-pointer flex flex-col h-full bg-transparent transition-all duration-300"
    >
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#E4DFD3] border border-[#D9D3C7]/40 rounded-xl lg:rounded-2xl">
        {news.image ? (
          <Image
            src={mediaSrc(news.image)}
            alt={str(news.heading || news.name || "") ?? ""}
            fill sizes="(max-width: 1023px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#8A8378]/40 font-serif italic text-xs">
            No Image
          </div>
        )}
        <div className="absolute top-3 left-3 bg-[#1B1815]/80 text-[#F7F4EE] text-[9px] font-semibold tracking-wider px-2 py-0.5">
          N° {dispatchNo}
        </div>
      </div>

      <div className="flex flex-col flex-1 pt-4 pb-2">
        {publishedDate && (
          <div className="flex items-center gap-1.5 text-[#8A8378] text-xs font-medium mb-1.5">
            <Calendar size={12} className="text-primary" />
            <span>{publishedDate}</span>
          </div>
        )}

        <h3 className="text-sm lg:text-lg font-semibold italic text-[#1B1815] group-hover:text-primary transition-colors duration-200 leading-snug line-clamp-2 mb-2 ">
          {nodeOf(news.heading)}
        </h3>

        <div
          className="text-[#5A554C] text-xs leading-relaxed line-clamp-2 mb-3 rendered-html"
          dangerouslySetInnerHTML={{ __html: formatHtml(news.description) }}
        />

        <div className="mt-auto pt-1 flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
          <span>Read Story</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.article>
  );
}
