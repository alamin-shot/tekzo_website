import type { ReelTrackProps } from "@/types/props/home";
import { mapList } from "@/lib/json";
import { useVideoTrack } from "@/Components/Home/LiveSection/LiveProductModal/VideoTrack/hooks/useVideoTrack";
import VideoTrackItem from "@/Components/Home/LiveSection/LiveProductModal/VideoTrack/VideoTrackItem";

// ─── Video Track (desktop) ────────────────────────────────────────────────────
export function VideoTrack({
  products,
  index,
  muted,
  onNavigate,
  onMuteToggle,
  onClose,
}: ReelTrackProps) {
  const videoTrack = useVideoTrack({ products });
  const { containerRef, cw, n, xForDiff, centerW, sideW } = videoTrack;

  return (
    <div ref={containerRef} className="relative w-full h-full ">
      {cw > 0 &&
        mapList(products, (product, i) => {
          let diff = i - index;
          if (diff > n / 2) diff -= n;
          if (diff < -n / 2) diff += n;

          const isCenter = diff === 0;
          const isVisible = Math.abs(diff) <= 1;
          const x = xForDiff(diff);
          const width = isCenter ? centerW : sideW;
          const zIndex = isCenter ? 20 : isVisible ? 10 : 0;

          return (
            <VideoTrackItem
              key={`slot-${i}`}
              videoTrack={videoTrack}
              i={i}
              width={width}
              zIndex={zIndex}
              isVisible={isVisible}
              x={x}
              isCenter={isCenter}
              onNavigate={onNavigate}
              product={product}
              muted={muted}
              onMuteToggle={onMuteToggle}
              onClose={onClose}
              diff={diff}
            />
          );
        })}
    </div>
  );
}
