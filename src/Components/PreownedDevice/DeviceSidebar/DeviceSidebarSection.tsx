import { hasImages } from "@/Components/PreownedDevice/DeviceSidebar/deviceSidebar.helpers";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str } from "@/lib/render";
import ProductInfo from "@/Components/PreownedDevice/DeviceSidebar/ProductInfo";
import type { DeviceSidebarSectionProps } from "@/Components/PreownedDevice/DeviceSidebar/DeviceSidebarSection/deviceSidebarSection.data";
import DesktopImageSliderList from "@/Components/PreownedDevice/DeviceSidebar/DeviceSidebarSection/DesktopImageSliderList";

export default function DeviceSidebarSection({ deviceSidebar, listing }: DeviceSidebarSectionProps) {
  const {
    lst, setSelectedImageIndex, setIsImageModalOpen, handleWishlistToggle, isWishlisted,
  } = deviceSidebar;

  return (
    <div className="flex-1 overflow-y-auto p-6 pb-32 no-scrollbar">
      {/* Desktop Image Slider */}
      {lst?.images && hasImages(listing) ? (
        <DesktopImageSliderList
          listing={listing}
          setSelectedImageIndex={setSelectedImageIndex}
          setIsImageModalOpen={setIsImageModalOpen}
        />
      ) : (
        <div
          className="bg-gray-50 rounded-2xl p-6 mb-6 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors h-80"
          onClick={() => {
            setSelectedImageIndex(0);
            setIsImageModalOpen(true);
          }}
        >
          <Image
            src={mediaSrc(lst?.product_image || "/placeholder.jpg")}
            alt={str(lst?.product_name) ?? ""}
            width={300}
            height={300}
            className="object-contain"
          />
        </div>
      )}

      {/* Product Info */}
      <ProductInfo
        lst={lst}
        handleWishlistToggle={handleWishlistToggle}
        isWishlisted={isWishlisted}
      />
    </div>
  );
}
