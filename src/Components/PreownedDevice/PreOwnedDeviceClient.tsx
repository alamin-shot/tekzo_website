"use client";


// Import Common Modal and Content Components
import type { PreOwnedDeviceClientProps } from "@/types/props/product";
import { usePreOwnedDevice } from "@/hooks/PreownedDevice/PreOwnedDeviceClient/usePreOwnedDevice";
import AvailableUnitsSection from "@/Components/PreownedDevice/PreOwnedDeviceClient/AvailableUnitsSection";

export default function PreOwnedDeviceClient({
  listings,
  conditions,
  storages,
  brand,
  pagination,
  currentPage,
  stock,
  similarModels,
}: PreOwnedDeviceClientProps) {
  const preOwnedDevice = usePreOwnedDevice({ storages, listings, conditions });
  return (
    <>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      `}</style>

      <AvailableUnitsSection
        preOwnedDevice={preOwnedDevice}
        brand={brand}
        listings={listings}
        pagination={pagination}
        currentPage={currentPage}
        stock={stock}
        similarModels={similarModels}
      />
    </>
  );
}
