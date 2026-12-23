import type { NewsCardProps } from "@/types/props/home";
import { fieldsOf } from "@/lib/json";
import { formatDate } from "@/helpers/HomePageNews/homePageNews.helpers";
import { motion } from "framer-motion";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import { Calendar, ArrowUpRight } from "lucide-react";

export function NewsCard({ news, onClick }: NewsCardProps) {
  // `n.created_at` threw for a null item; fieldsOf keeps that.
  const n = fieldsOf(news);
  const publishedDate = formatDate(n.created_at);

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick(news)}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col h-full"
    >
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <Image
          src={mediaSrc(n.image)}
          alt={str(n.heading || n.name || "News thumbnail") ?? ""}
          fill sizes="(max-width: 1023px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category Badge (Optional) */}
        {n.category ? (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {nodeOf(n.category)}
          </span>
        ) : (
          nodeOf(n.category)
        )}
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1">
        {/* Date */}
        {publishedDate && (
          <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium mb-2.5">
            <Calendar size={13} className="text-gray-400" />
            <time>{publishedDate}</time>
          </div>
        )}

        {/* Title */}
        <h3 className="text-base lg:text-lg font-bold text-gray-800 mb-2.5 group-hover:text-secondary transition-colors line-clamp-2 leading-snug">
          {nodeOf(n.heading)}
        </h3>

        {/* Description */}
        {/* <div
          className="text-gray-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-0 overflow-hidden"
          dangerouslySetInnerHTML={{ __html: n.description }}
        /> */}

        {/* Card Footer Call-to-action */}
        <div className="pt-3 border-t border-gray-50 flex items-center justify-between text-xs font-semibold text-secondary group-hover:text-secondary/70">
          <span>Read Full Article</span>
          <ArrowUpRight
            size={16}
            className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </div>
      </div>
    </motion.article>
  );
}
