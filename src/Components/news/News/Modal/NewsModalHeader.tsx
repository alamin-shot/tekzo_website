import { nodeOf, str } from "@/lib/render";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { Calendar } from "lucide-react";
import { formatHtml } from "@/lib/formatHtml";
import type { useModal } from "@/Components/news/News/Modal/hooks/useModal";
import type { JsonRecord } from "@/types/json";

type NewsModalHeaderProps = Pick<
  ReturnType<typeof useModal>,
  | "scrollRef" | "checkScroll"
> & {
  news: JsonRecord;
  dispatchNo: string;
  publishedDate: string | null;
};

export default function NewsModalHeader({ scrollRef, checkScroll, news, dispatchNo, publishedDate }: NewsModalHeaderProps) {
  return (
    <div
      ref={scrollRef}
      onScroll={checkScroll}
      className="overflow-y-auto flex-1 no-scrollbar"
    >
      {nodeOf(news.image && (
        <div className="relative w-full aspect-video shrink-0">
          <Image
            src={mediaSrc(news.image)}
            alt={str(news.heading || news.name || "") ?? ""}
            fill sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B1815]/80 via-[#1B1815]/20 to-transparent" />
          <div className="absolute top-4 left-4 bg-primary text-[#F7F4EE] text-[10px] font-semibold tracking-widest px-2.5 py-1">
            DISPATCH {dispatchNo}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            {publishedDate && (
              <div className="flex items-center gap-1.5 text-white/80 text-xs font-medium mb-2">
                <Calendar size={12} />
                <span>{publishedDate}</span>
              </div>
            )}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold italic text-white leading-tight drop-shadow ">
              {nodeOf(news.heading)}
            </h2>
          </div>
        </div>
      ))}

      {!news.image && (
        <div className="p-6 sm:p-8 pb-0">
          <div className="text-primary text-[10px] font-semibold tracking-widest mb-3">
            DISPATCH {dispatchNo}
          </div>
          {publishedDate && (
            <div className="flex items-center gap-1.5 text-[#8A8378] text-xs font-medium mb-3">
              <Calendar size={12} />
              <span>{publishedDate}</span>
            </div>
          )}
          <h2 className="text-xl sm:text-3xl font-semibold italic text-[#1B1815] leading-tight pr-12 ">
            {nodeOf(news.heading)}
          </h2>
        </div>
      )}

      <div className="p-6 sm:p-8">
        <div className="w-10 h-[2px] bg-primary mb-6" />
        <div
          className="text-[#5A554C] text-sm sm:text-base leading-relaxed prose prose-sm max-w-none rendered-html"
          dangerouslySetInnerHTML={{ __html: formatHtml(news.description) }}
        />
      </div>
    </div>
  );
}
