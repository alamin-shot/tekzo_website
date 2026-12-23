import { motion } from "framer-motion";
import VideoTrackSection from "@/Components/Home/LiveSection/LiveProductModal/VideoTrack/VideoTrackSection";
import { MediaPlayer } from "@/Components/Home/LiveSection/LiveProductModal/MediaPlayer";
import { rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import type { useVideoTrack } from "@/Components/Home/LiveSection/LiveProductModal/VideoTrack/hooks/useVideoTrack";

interface VideoTrackItemProps {
  videoTrack: ReturnType<typeof useVideoTrack>;
  i: number;
  width: number;
  zIndex: number;
  isVisible: boolean;
  x: number;
  isCenter: boolean;
  onNavigate: (dir: number) => void;
  product: unknown;
  muted: boolean;
  onMuteToggle: () => void;
  onClose: () => void;
  diff: number;
}

export default function VideoTrackItem({
  videoTrack,
  i,
  width,
  zIndex,
  isVisible,
  x,
  isCenter,
  onNavigate,
  product,
  muted,
  onMuteToggle,
  onClose,
  diff,
}: VideoTrackItemProps) {
  const { SPRING, REDUCED_CENTER_H, videoW, sidePanelW, SIDE_H } = videoTrack;

  return (
    <motion.div
      className="absolute top-1/2"
      style={{
        width,
        zIndex,
        pointerEvents: isVisible ? "auto" : "none",
      }}
      animate={{
        x,
        y: "-50%",
        opacity: isCenter ? 1 : isVisible ? 1 : 0,
      }}
      transition={SPRING}
    >
      {isCenter ? (
        <VideoTrackSection
          REDUCED_CENTER_H={REDUCED_CENTER_H}
          onNavigate={onNavigate}
          videoW={videoW}
          i={i}
          product={product}
          muted={muted}
          onMuteToggle={onMuteToggle}
          sidePanelW={sidePanelW}
          onClose={onClose}
        />
      ) : (
        <div
          className="relative w-full rounded-3xl overflow-hidden shadow-xl cursor-pointer"
          style={{ height: SIDE_H }}
          onClick={() => onNavigate(diff)}
        >
          <MediaPlayer
            key={`side-vid-${i}`}
            src={rec(product)?.video_link || "/demo-section.mp4"}
            autoPlay
            loop
            playsInline
            muted
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />

          {/* Product Name Overlay at Bottom - Gradient from black to transparent */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pointer-events-none">
            <p className="text-white text-[10px] line-clamp-2">
              {nodeOf(rec(rec(product)?.product)?.product_name || "Product")}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
