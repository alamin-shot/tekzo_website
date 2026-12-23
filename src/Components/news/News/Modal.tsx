import type { NewsModalProps } from "@/types/props/content";
import { fieldsOf } from "@/lib/json";
import { formatDate } from "@/Components/news/News/news.helpers";
import { motion, AnimatePresence } from "framer-motion";
import { switzer } from "@/lib/fonts";
import { X } from "lucide-react";
import { useModal } from "@/Components/news/News/Modal/hooks/useModal";
import NewsModalHeader from "@/Components/news/News/Modal/NewsModalHeader";

/* ---------- modal ---------- */

export function Modal({ news: entry, index, onClose, totalCount }: NewsModalProps) {
  const { scrollRef, checkScroll, showScrollIndicator } = useModal({ entry });

  if (!entry) return null;
  // `news.x` on a truthy value (a primitive has no fields, as before)
  const news = fieldsOf(entry);

  const publishedDate = formatDate(news.created_at);
  const dispatchNo = String(Number(totalCount) - index).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`${switzer.variable} fixed inset-0 z-999 flex items-end sm:items-center justify-center bg-[#1B1815]/75 backdrop-blur-sm sm:p-6`}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
        className="pb-20 lg:pb-0 bg-white w-full sm:max-w-2xl lg:max-w-4xl lg:rounded-[40px] flex flex-col shadow-2xl overflow-hidden relative h-screen sm:h-[80vh]  "
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-4 right-4 z-20 bg-[#F7F4EE]/90 text-[#1B1815] border border-[#1B1815]/20 w-9 h-9 flex items-center justify-center shadow-md hover:bg-primary hover:text-[#F7F4EE] hover:border-[#C1571F] transition-colors cursor-pointer lg:rounded-full"
        >
          <X size={16} />
        </button>

        <NewsModalHeader
          scrollRef={scrollRef}
          checkScroll={checkScroll}
          news={news}
          dispatchNo={dispatchNo}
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
              <div className="bg-[#1B1815] text-[#F7F4EE] px-4 py-2 text-[10px] font-semibold tracking-widest animate-bounce">
                SCROLL FOR MORE ↓
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
