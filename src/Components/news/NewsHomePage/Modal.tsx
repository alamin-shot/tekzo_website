import type { NewsHomeModalProps } from "@/types/props/content";
import { motion } from "framer-motion";
import { useModal } from "@/Components/news/NewsHomePage/Modal/hooks/useModal";
import ScrollMoreSection from "@/Components/news/NewsHomePage/Modal/ScrollMoreSection";

export function Modal({ news: entry, onClose }: NewsHomeModalProps) {
  const { news, scrollRef, checkScroll, showScrollIndicator } = useModal({ entry });

  if (!news) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-0 sm:p-6"
      onClick={onClose}
    >
      <ScrollMoreSection
        onClose={onClose}
        scrollRef={scrollRef}
        checkScroll={checkScroll}
        news={news}
        showScrollIndicator={showScrollIndicator}
      />
    </motion.div>
  );
}
