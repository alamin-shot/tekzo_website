import { hasImages } from "@/helpers/PreownedDevice/DeviceSidebar/deviceSidebar.helpers";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import ProductInfoPanel from "@/Components/PreownedDevice/DeviceSidebar/ProductInfoPanel";
import type { DeviceSidebarPanelProps } from "@/types/components/PreownedDevice/DeviceSidebar/DeviceSidebarPanel/deviceSidebarPanel.types";
import MobileImageSliderList from "@/Components/PreownedDevice/DeviceSidebar/DeviceSidebarPanel/MobileImageSliderList";

export default function DeviceSidebarPanel({ deviceSidebar, listing, isOutOfStock }: DeviceSidebarPanelProps) {
  const {
    lst, setSelectedImageIndex, setIsImageModalOpen, handleWishlistToggle, isWishlisted,
  } = deviceSidebar;

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 pb-32">
      {/* Mobile Image Slider */}
      {lst?.images && hasImages(listing) ? (
        <MobileImageSliderList
          listing={listing}
          setSelectedImageIndex={setSelectedImageIndex}
          setIsImageModalOpen={setIsImageModalOpen}
        />
      ) : (
        <div
          className="bg-gray-50 rounded-2xl p-4 mb-4 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors h-64"
          onClick={() => {
            setSelectedImageIndex(0);
            setIsImageModalOpen(true);
          }}
        >
          <Image
            src={mediaSrc(lst?.product_image || "/placeholder.jpg")}
            alt={str(lst?.product_name) ?? ""}
            width={200}
            height={200}
            className="object-contain"
          />
        </div>
      )}

      {/* Product Info */}
      <ProductInfoPanel
        lst={lst}
        handleWishlistToggle={handleWishlistToggle}
        isWishlisted={isWishlisted}
        isOutOfStock={isOutOfStock}
      />
    </div>
  );
}
