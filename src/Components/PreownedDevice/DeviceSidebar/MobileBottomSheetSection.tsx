import { X, ShoppingCart } from "lucide-react";
import DeviceSidebarPanel from "@/Components/PreownedDevice/DeviceSidebar/DeviceSidebarPanel";
import type { useDeviceSidebar } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebar";

interface MobileBottomSheetSectionProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  isOpen: boolean;
  onClose: () => void;
  listing: {};
  isOutOfStock: boolean;
}

export default function MobileBottomSheetSection({ deviceSidebar, isOpen, onClose, listing, isOutOfStock }: MobileBottomSheetSectionProps) {
  const {
    handleBuyNow, buyingNow, handleAddToCart, addingToCart, isAdded,
  } = deviceSidebar;

  return (
    <div
      className={`lg:hidden absolute bottom-0 left-0 right-0 bg-white shadow-2xl transition-transform duration-300 ease-out transform ${
            isOpen ? "translate-y-0" : "translate-y-full"
          } h-[90%] rounded-t-3xl flex flex-col`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-center pt-3 pb-2 shrink-0">
        <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
      </div>

      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
        <h2 className="text-sm sm:text-lg font-bold text-gray-900">
          Device Details
        </h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>
      </div>

      <DeviceSidebarPanel
        deviceSidebar={deviceSidebar}
        listing={listing}
        isOutOfStock={isOutOfStock}
      />

      <div className="absolute bottom-0 left-0 right-0 px-6 py-4 border-t border-gray-100 bg-white">
        <div className="flex gap-2">
          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock || buyingNow}
            className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                  isOutOfStock
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : buyingNow
                      ? "bg-primary/70 text-white cursor-wait"
                      : "bg-primary text-white hover:bg-[#e5692a] active:scale-[0.98]"
                }`}
          >
            {buyingNow ? (
              <>
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="hidden sm:inline">Processing...</span>
              </>
            ) : isOutOfStock ? (
              "Out of Stock"
            ) : (
              "Buy Now"
            )}
          </button>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || addingToCart || isAdded}
            className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                  isOutOfStock || addingToCart || isAdded
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98]"
                }`}
          >
            {addingToCart ? (
              <>
                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="hidden sm:inline">Adding...</span>
              </>
            ) : isAdded ? (
              "Added!"
            ) : (
              <>
                <ShoppingCart size={14} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
