import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import type { VideoSectionProps } from "@/types/components/Home/LiveSection/LiveProductModal/MobileTrack/VideoSection/videoSection.types";
import IndicatorsList from "@/Components/Home/LiveSection/LiveProductModal/MobileTrack/VideoSection/IndicatorsList";
import VideoPanel from "@/Components/Home/LiveSection/LiveProductModal/MobileTrack/VideoSection/VideoPanel";

export default function VideoSection({
  index,
  product,
  muted,
  onMuteToggle,
  onClose,
  onNavigate,
  products,
}: VideoSectionProps) {
  return (
    <div
      className="relative mx-4 mt-4 mb-6 rounded-3xl  "
      style={{ height: "50vh" }}
    >
      <VideoPanel
        index={index}
        product={product}
        muted={muted}
        onMuteToggle={onMuteToggle}
      />
      {/* Top Controls */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-40 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 flex items-center justify-center cursor-pointer shadow-lg hover:bg-white"
      >
        <X size={18} />
      </button>
      {/* Navigation Arrows */}
      <button
        onClick={() => onNavigate(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 flex items-center justify-center cursor-pointer shadow-lg hover:bg-white"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => onNavigate(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 flex items-center justify-center cursor-pointer shadow-lg hover:bg-white"
      >
        <ChevronRight size={18} />
      </button>
      {/* Indicators */}
      <IndicatorsList products={products} index={index} />

      {/* Expand/Collapse Button */}
      <Image
        src={"/reels-moon.svg"}
        alt="reels modal"
        width={300}
        height={300}
        className="absolute -bottom-[40px] left-[94px] z-30 w-9 rotate-90"
      ></Image>
      <button
        onClick={() => onNavigate(1)}
        className="absolute -bottom-6 left-22 z-30 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer shadow-lg"
      >
        <motion.div animate={{ rotate: 0 }} className="transform">
          <ChevronLeft className="rotate-270" size={20} />
        </motion.div>
      </button>
    </div>
  );
}
