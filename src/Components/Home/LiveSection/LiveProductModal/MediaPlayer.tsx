import type { MediaPlayerProps } from "@/types/props/home";
import { isVideoUrl } from "@/helpers/Home/LiveSection/LiveProductModal/liveProductModal.helpers";
import { str } from "@/lib/render";
import { VolumeX, Volume2 } from "lucide-react";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";

// Renders video or image-with-play-overlay depending on the URL type
export function MediaPlayer({
  src,
  autoPlay,
  muted,
  loop,
  playsInline,
  preload,
  className,
  onMuteToggle,
  showMuteBtn,
  isMuted,
}: MediaPlayerProps) {
  if (isVideoUrl(src)) {
    return (
      <>
        <video
          src={str(src)}
          autoPlay={autoPlay}
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          preload={preload}
          className={className}
        />
        {showMuteBtn && (
          <button
            onClick={onMuteToggle}
            className="absolute top-4 left-4 z-30 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        )}
      </>
    );
  }
  return (
    <Image
      src={mediaSrc(src || "/placeholder.jpg")}
      alt="product media"
      fill
      sizes="100vw"
      className={`object-cover ${className}`}
    />
  );
}
