import type { NewsHomeCardProps } from "@/types/props/content";
import { fieldsOf, requireString } from "@/lib/json";
import { motion } from "framer-motion";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";

export function NewsCard({ news: entry, onClick }: NewsHomeCardProps) {
  const news = fieldsOf(entry);
  // `.replace` on a truthy non-string threw; kept
  const plainDescription = news.description
    ? requireString(news.description).replace(/<[^>]*>?/gm, "")
    : "";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => onClick(entry)}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer group flex flex-col h-full mb-8 "
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={mediaSrc(news.image)}
          alt={str(news.heading) ?? ""}
          fill sizes="(max-width: 1023px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
      </div>

      <div className="p-2 lg:p-7 flex flex-col flex-1">
        <h3 className="text-base lg:text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
          {nodeOf(news.heading)}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
          {plainDescription}
        </p>
      </div>
    </motion.article>
  );
}
