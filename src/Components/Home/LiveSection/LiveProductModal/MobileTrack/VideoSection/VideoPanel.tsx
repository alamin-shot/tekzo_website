import { AnimatePresence, motion } from "framer-motion";
import { MediaPlayer } from "@/Components/Home/LiveSection/LiveProductModal/MediaPlayer";
import { rec } from "@/lib/json";

interface VideoPanelProps {
  index: number;
  product: unknown;
  muted: boolean;
  onMuteToggle: () => void;
}

export default function VideoPanel({ index, product, muted, onMuteToggle }: VideoPanelProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        className="absolute inset-0 "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <MediaPlayer
          key={`mobile-video-${index}`}
          src={rec(product)?.video_link || "/demo-section.mp4"}
          autoPlay
          loop
          playsInline
          muted={muted}
          preload="metadata"
          className="w-full h-full object-cover rounded-[40px]"
          showMuteBtn={true}
          isMuted={muted}
          onMuteToggle={onMuteToggle}
        />
      </motion.div>
    </AnimatePresence>
  );
}
