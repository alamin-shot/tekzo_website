import { ShoppingCart } from "lucide-react";
import type { useDeviceSidebar } from "@/Components/PreownedDevice/DeviceSidebar/hooks/useDeviceSidebar";

interface SidebarPurchaseButtonsProps {
  deviceSidebar: ReturnType<typeof useDeviceSidebar>;
  isOutOfStock: boolean;
}

export default function SidebarPurchaseButtons({ deviceSidebar, isOutOfStock }: SidebarPurchaseButtonsProps) {
  const {
    handleBuyNow, lst, buyingNow, handleAddToCart, addingToCart, isAdded,
  } = deviceSidebar;

  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100 bg-white">
      <div className="flex gap-3">
        {/* Buy Now Button */}
        <button
          onClick={handleBuyNow}
          // Disabled if stock is explicitly false OR other loading/out-of-stock states are true
          disabled={
            lst?.is_stock === false || isOutOfStock || buyingNow
          }
          className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                  lst?.is_stock === false || isOutOfStock
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : buyingNow
                      ? "bg-primary/70 text-white cursor-wait"
                      : "bg-primary text-white hover:bg-[#e5692a] active:scale-[0.98]"
                }`}
        >
          {buyingNow ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Processing...
            </>
          ) : lst?.is_stock === false || isOutOfStock ? (
            "Out of Stock"
          ) : (
            "Buy Now"
          )}
        </button>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          // Disabled if stock is explicitly false OR other states are true
          disabled={
            lst?.is_stock === false ||
            isOutOfStock ||
            addingToCart ||
            isAdded
          }
          className={`w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                  lst?.is_stock === false ||
                  isOutOfStock ||
                  addingToCart ||
                  isAdded
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98]"
                }`}
        >
          {addingToCart ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Adding...
            </>
          ) : isAdded ? (
            "Added!"
          ) : lst?.is_stock === false || isOutOfStock ? (
            "Out of Stock"
          ) : (
            <>
              <ShoppingCart size={16} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
