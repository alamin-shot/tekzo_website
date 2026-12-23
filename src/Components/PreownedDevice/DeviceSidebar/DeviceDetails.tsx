import { X } from "lucide-react";
import DeviceSidebarSection from "@/Components/PreownedDevice/DeviceSidebar/DeviceSidebarSection";
import SidebarPurchaseButtons from "@/Components/PreownedDevice/DeviceSidebar/SidebarPurchaseButtons";
import MobileBottomSheetSection from "@/Components/PreownedDevice/DeviceSidebar/MobileBottomSheetSection";
import type { useDeviceSidebar } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebar";

interface DeviceDetailsProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  isOpen: boolean;
  onClose: () => void;
  listing: {};
  isOutOfStock: boolean;
}

export default function DeviceDetails({ deviceSidebar, isOpen, onClose, listing, isOutOfStock }: DeviceDetailsProps) {
  const { sidebarRef } = deviceSidebar;

  return (
    <div
      className={`fixed inset-0 z-9999 transition-all duration-300 ${
          isOpen ? "visible" : "invisible"
        }`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 backdrop ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        onClick={onClose}
      />

      {/* Desktop Sidebar */}
      <div
        ref={sidebarRef}
        className={`hidden lg:flex absolute right-0 top-0 h-full bg-white shadow-2xl transition-transform duration-300 ease-out transform ${
            isOpen ? "translate-x-0" : "translate-x-full"
          } w-[30%] flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100 shrink-0">
          <h2 className="text-xl font-bold text-gray-900">Device Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <DeviceSidebarSection deviceSidebar={deviceSidebar} listing={listing} />

        <SidebarPurchaseButtons
          deviceSidebar={deviceSidebar}
          isOutOfStock={isOutOfStock}
        />
      </div>

      {/* Mobile Bottom Sheet */}
      <MobileBottomSheetSection
        deviceSidebar={deviceSidebar}
        isOpen={isOpen}
        onClose={onClose}
        listing={listing}
        isOutOfStock={isOutOfStock}
      />
    </div>
  );
}
