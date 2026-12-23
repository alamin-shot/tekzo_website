"use client";

import type { DeviceSidebarProps } from "@/types/props/product";
import { fieldsOf } from "@/lib/json";

import ImageModal from "./ImageModal";
import { hasImages } from "@/Components/PreownedDevice/DeviceSidebar/deviceSidebar.helpers";
import { useDeviceSidebar } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebar";
import DeviceDetails from "@/Components/PreownedDevice/DeviceSidebar/DeviceDetails";

export default function DeviceSidebar({
  isOpen,
  onClose,
  listing,
  setIsSidebarOpen,
}: DeviceSidebarProps) {
  const deviceSidebar = useDeviceSidebar({ listing, isOpen, onClose });
  const { lst, setIsImageModalOpen, isImageModalOpen, selectedImageIndex } = deviceSidebar;

  if (!listing) return null;

  const isOutOfStock = lst?.stock === false || lst?.stock === 0;

  return (
    <>
      <DeviceDetails
        deviceSidebar={deviceSidebar}
        isOpen={isOpen}
        onClose={onClose}
        listing={listing}
        isOutOfStock={isOutOfStock}
      />

      {/* Image Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        images={
          lst?.images && hasImages(listing)
            ? fieldsOf(listing).images
            : [{ image: lst?.product_image }]
        }
        initialIndex={selectedImageIndex}
        setIsSidebarOpen={setIsSidebarOpen}
        productTitle={lst?.product_name}
      />
    </>
  );
}
