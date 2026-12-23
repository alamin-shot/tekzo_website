import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, nodeOf } from "@/lib/render";
import { Calendar } from "lucide-react";
import { formatHtml } from "@/lib/formatHtml";
import type { useModal } from "@/Components/HomePageNews/Modal/hooks/useModal";
import type { JsonRecord } from "@/types/json";

type ScrollableContentProps = Pick<
  ReturnType<typeof useModal>,
  | "scrollRef" | "checkScroll"
> & {
  n: JsonRecord;
  publishedDate: string | null;
};

export default function ScrollableContent({ scrollRef, checkScroll, n, publishedDate }: ScrollableContentProps) {
  return (
    <div
      ref={scrollRef}
      onScroll={checkScroll}
      className="overflow-y-auto flex-1 no-scrollbar"
    >
      {/* Hero Image */}
      {n.image ? (
        <div className="relative w-full aspect-video shrink-0">
          <Image
            src={mediaSrc(n.image)}
            alt={str(n.heading || n.name || "") ?? ""}
            fill sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
            priority
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
            {publishedDate && (
              <div className="flex items-center gap-1.5 text-white/80 text-xs font-medium mb-2">
                <Calendar size={12} />
                <span>{publishedDate}</span>
              </div>
            )}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight drop-shadow">
              {nodeOf(n.heading)}
            </h2>
          </div>
        </div>
      ) : (
        nodeOf(n.image)
      )}

      {/* No image fallback header */}
      {!n.image && (
        <div className="p-6 sm:p-8 pb-0">
          {publishedDate && (
            <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium mb-3">
              <Calendar size={12} />
              <span>{publishedDate}</span>
            </div>
          )}
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800 leading-tight pr-12">
            {nodeOf(n.heading)}
          </h2>
        </div>
      )}

      {/* Body */}
      <div className="p-5 sm:p-8">
        <div
          className="text-gray-500 text-sm sm:text-base leading-relaxed prose prose-sm max-w-none rendered-html"
          dangerouslySetInnerHTML={{ __html: formatHtml(n.description) }}
        />
      </div>
    </div>
  );
}
