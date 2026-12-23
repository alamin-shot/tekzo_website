import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, nodeOf } from "@/lib/render";
import { formatHtml } from "@/lib/formatHtml";
import type { useModal } from "@/Components/news/NewsHomePage/Modal/hooks/useModal";

type ScrollMoreSectionProps = Pick<
  ReturnType<typeof useModal>,
  | "scrollRef" | "checkScroll" | "news" | "showScrollIndicator"
> & {
  onClose: () => void;
};

export default function ScrollMoreSection({ onClose, scrollRef, checkScroll, news, showScrollIndicator }: ScrollMoreSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.95 }}
      className="bg-white w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-4xl lg:max-w-5xl lg:max-h-[70vh] sm:rounded-3xl flex flex-col shadow-2xl overflow-hidden relative"
      onClick={(e) => e.stopPropagation()}
    >
      {/* --- FIXED HEADER (Close Button) --- */}
      <div className="absolute top-4 right-4  z-1100">
        <button
          onClick={onClose}
          className="bg-black/20 cursor-pointer hover:bg-primary backdrop-blur-md text-white rounded-full p-2 transition-all duration-300 shadow-lg"
        >
          <X size={24} />
        </button>
      </div>

      {/* --- MAIN CONTENT (Scrollable Area) --- */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex-1 overflow-y-auto scroll-smooth no-scrollbar"
      >
        {/* Header Image */}
        <div className="relative w-full aspect-video lg:h-[450px]">
          <Image
            src={mediaSrc(news.image)}
            alt={str(news.heading) ?? ""}
            fill sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {/* Gradient Overlay for Title */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        {/* Text Content */}
        <div className="px-6 pb-12 sm:px-12 -mt-10 relative z-10">
          <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-sm">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-800 mb-6 leading-tight">
              {nodeOf(news.heading)}
            </h2>

            {/* HTML Description with Prose styling */}
            <div
              className="prose prose-sm sm:prose-lg max-w-none text-gray-600 
              prose-img:rounded-2xl prose-img:shadow-lg prose-p:leading-relaxed rendered-html"
              dangerouslySetInnerHTML={{ __html: formatHtml(news.description) }}
            />
          </div>
        </div>
      </div>

      {/* --- SCROLL INDICATOR --- */}
      <AnimatePresence>
        {showScrollIndicator && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-100 pointer-events-none"
          >
            <div className="bg-gray-900 text-white px-5 py-2 rounded-full text-[11px] font-extrabold shadow-2xl animate-bounce tracking-widest uppercase">
              Scroll for more ↓
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
