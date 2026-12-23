import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { MediaPlayer } from "@/Components/Home/LiveSection/LiveProductModal/MediaPlayer";
import { rec } from "@/lib/json";
import { ProductDetail } from "@/Components/Home/LiveSection/LiveProductModal/ProductDetail";
import type { useVideoTrack } from "@/Components/Home/LiveSection/LiveProductModal/VideoTrack/hooks/useVideoTrack";

type VideoTrackSectionProps = Pick<
  ReturnType<typeof useVideoTrack>,
  | "REDUCED_CENTER_H" | "videoW" | "sidePanelW"
> & {
  onNavigate: (dir: number) => void;
  i: number;
  product: unknown;
  muted: boolean;
  onMuteToggle: () => void;
  onClose: () => void;
};

export default function VideoTrackSection({
  REDUCED_CENTER_H,
  onNavigate,
  videoW,
  i,
  product,
  muted,
  onMuteToggle,
  sidePanelW,
  onClose,
}: VideoTrackSectionProps) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex rounded-[45px] overflow-hidden shadow-2xl bg-white p-2"
        style={{ height: REDUCED_CENTER_H }}
      >
        <div className="relative">
          {/* Navigation Arrow on Video - positioned on the video itself */}
          <div className="">
            <Image
              src={"/reels-moon.svg"}
              alt="reels modal"
              width={300}
              height={300}
              className="absolute -right-[1px] top-[130px] -translate-y-1/2 z-50 w-9 "
            ></Image>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNavigate(1);
              }}
              className="absolute -right-6 top-[130px] -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer shadow-lg hover:bg-orange-700 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div
            className="shrink-0 rounded-[40px] overflow-hidden"
            style={{ width: videoW }}
          >
            <MediaPlayer
              key={`center-vid-${i}`}
              src={rec(product)?.video_link || "/demo-section.mp4"}
              autoPlay
              loop
              playsInline
              muted={muted}
              preload="auto"
              className="absolute inset-0 rounded-[40px]   w-full h-full object-cover"
              showMuteBtn={true}
              isMuted={muted}
              onMuteToggle={onMuteToggle}
            />
          </div>
        </div>

        <div
          className="relative shrink-0 bg-white overflow-y-auto"
          style={{ width: sidePanelW }}
        >
          <ProductDetail
            product={product}
            onClose={onClose}
            isMobile={false}
          />
        </div>
      </div>
    </div>
  );
}
