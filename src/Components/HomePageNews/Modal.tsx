import type { NewsModalProps } from "@/types/props/home";
import { fieldsOf } from "@/lib/json";
import { formatDate } from "@/Components/HomePageNews/homePageNews.helpers";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useModal } from "@/Components/HomePageNews/Modal/hooks/useModal";
import ScrollableContent from "@/Components/HomePageNews/Modal/ScrollableContent";

export function Modal({ news, onClose }: NewsModalProps) {
  const { scrollRef, checkScroll, showScrollIndicator } = useModal({ news });

  if (!news) return null;
  const n = fieldsOf(news);

  const publishedDate = formatDate(n.created_at);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-100 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
        className="bg-white w-full sm:max-w-2xl lg:max-w-4xl sm:rounded-3xl flex flex-col shadow-2xl overflow-hidden relative max-h-[100dvh] sm:max-h-[75vh] pb-17 lg:pb-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/20 backdrop-blur-md text-gray-600 border border-white/30 rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-white/40 transition cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Scrollable content — image + body together */}
        <ScrollableContent
          scrollRef={scrollRef}
          checkScroll={checkScroll}
          n={n}
          publishedDate={publishedDate}
        />

        <AnimatePresence>
          {showScrollIndicator && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none hidden sm:block"
            >
              <div className="bg-gray-900 text-white px-4 py-2 rounded-full text-[10px] font-bold shadow-2xl animate-bounce">
                SCROLL FOR MORE ↓
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
