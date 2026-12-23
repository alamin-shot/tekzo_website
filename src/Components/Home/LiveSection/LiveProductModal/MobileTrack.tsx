import type { ReelTrackProps } from "@/types/props/home";
import { itemAt } from "@/lib/json";
import { useRef, type TouchEvent } from "react";
import { ProductDetail } from "@/Components/Home/LiveSection/LiveProductModal/ProductDetail";
import VideoSection from "@/Components/Home/LiveSection/LiveProductModal/MobileTrack/VideoSection";

// ─── Mobile layout: Full Screen ──────────────────────
export function MobileTrack({
  products,
  index,
  muted,
  onNavigate,
  onMuteToggle,
  onClose,
}: ReelTrackProps) {
  const product = itemAt(products, index);
  const touchStartX = useRef<number | null>(null);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    // if (touchStartX.current === null) return;
    // const dx = e.changedTouches[0].clientX - touchStartX.current;
    // if (Math.abs(dx) > 50) onNavigate(dx < 0 ? 1 : -1);
    // touchStartX.current = null;
  };

  return (
    <div className="relative w-full h-full flex flex-col ">
      {/* mobile video ratio */}
      {/* Video Section - Rounded container */}
      <VideoSection
        index={index}
        product={product}
        muted={muted}
        onMuteToggle={onMuteToggle}
        onClose={onClose}
        onNavigate={onNavigate}
        products={products}
      />

      {/* Details Section - Scrollable */}
      <div className="flex-1 overflow-y-auto">
        <ProductDetail product={product} onClose={onClose} isMobile={true} />
      </div>
    </div>
  );
}
