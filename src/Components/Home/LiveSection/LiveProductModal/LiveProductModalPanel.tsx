import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { VideoTrack } from "@/Components/Home/LiveSection/LiveProductModal/VideoTrack";
import { mapList } from "@/lib/json";
import type { useLiveProductModal } from "@/Components/Home/LiveSection/LiveProductModal/hooks/useLiveProductModal";

type LiveProductModalPanelProps = Pick<
  ReturnType<typeof useLiveProductModal>,
  | "navigate" | "index" | "muted" | "setMuted"
> & {
  CENTER_H: number;
  products: unknown;
  onClose: () => void;
};

export default function LiveProductModalPanel({
  navigate,
  CENTER_H,
  products,
  index,
  muted,
  setMuted,
  onClose,
}: LiveProductModalPanelProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center ">
      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(-1);
        }}
        className=" absolute left-10 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft size={32} />
      </button>

      <motion.div
        key="stage"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full"
        style={{ height: CENTER_H }}
        onClick={(e) => e.stopPropagation()}
      >
        <VideoTrack
          products={products}
          index={index}
          muted={muted}
          onNavigate={navigate}
          onMuteToggle={() => setMuted((m) => !m)}
          onClose={onClose}
        />
      </motion.div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(1);
        }}
        className="absolute right-10 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight size={32} />
      </button>

      {/* Fixed Indicators - Stay in same position */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex justify-center gap-0.5 z-30">
        {mapList(products, (_, i) => (
          <div
            key={i}
            className={`h-1 rounded-[1px] transition-all duration-300 ${
                      i === index ? "w-16 bg-primary" : "w-4 bg-white/60"
                    }`}
          />
        ))}
      </div>
    </div>
  );
}
