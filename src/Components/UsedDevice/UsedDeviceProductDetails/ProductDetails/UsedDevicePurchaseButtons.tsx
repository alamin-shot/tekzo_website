import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";

interface UsedDevicePurchaseButtonsProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
}

export default function UsedDevicePurchaseButtons({ productDetailsState }: UsedDevicePurchaseButtonsProps) {
  const {
    pd, handleBuyNow, buyingNow, handleAddToCart, addingToCart, isAdded,
  } = productDetailsState;

  return (
    <div className="hidden lg:block pb-5">
      {/* Action Buttons */}
      {pd?.is_stock ? (
        <div className="grid grid-cols-2 gap-4 mt-3">
          {/* Buy Now Button */}
          <button
            onClick={handleBuyNow}
            disabled={buyingNow}
            className="bg-secondary text-white py-2.5 lg:py-4 2xl:py-7 rounded-[20px] font-semibold lg:font-bold transition-all active:translate-y-0.5 cursor-pointer disabled:opacity-70"
          >
            {buyingNow ? "Processing..." : "Buy Now"}
          </button>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={addingToCart || isAdded}
            className="bg-primary text-white py-2.5 lg:py-4 2xl:py-7 rounded-[20px] font-semibold lg:font-bold transition-all active:translate-y-0.5 cursor-pointer disabled:opacity-70"
          >
            {addingToCart ? "Adding..." : isAdded ? "Added!" : "Add to Bag"}
          </button>
        </div>
      ) : (
        <div className="mt-6">
          <button disabled className="w-full bg-gray-300 text-gray-600 py-4 rounded-xl font-bold cursor-not-allowed">
            Out of Stock
          </button>
        </div>
      )}
    </div>
  );
}
