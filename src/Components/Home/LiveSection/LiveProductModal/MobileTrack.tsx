import type { ReelTrackProps } from "@/types/props/home";
import { itemAt } from "@/lib/json";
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
