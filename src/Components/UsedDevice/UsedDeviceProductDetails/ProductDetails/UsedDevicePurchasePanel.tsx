import MobileTekzoCareCard from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCareCard";
import ProductBenefits from "@/Components/ReuseableComponent/ProductDetails/ProductBenefits";
import { ShoppingCart } from "lucide-react";
import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";

interface UsedDevicePurchasePanelProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function UsedDevicePurchasePanel({ productDetailsState, productDetails }: UsedDevicePurchasePanelProps) {
  const {
    pd, careVariant, selectedCare, handleCareSelect, handleBuyNow, buyingNow,
    handleAddToCart, addingToCart, isAdded,
  } = productDetailsState;

  return (
    <div className=" space-y-2 lg:space-y-3 lg:hidden">
      <MobileTekzoCareCard
        careData={pd?.cares}
        selectedVariant={careVariant}
        selectedCare={selectedCare}
        onCareSelect={handleCareSelect}
      />
      <ProductBenefits productDetails={productDetails} product={productDetails}></ProductBenefits>
      <button className="lg:hidden bg-white w-full rounded-xl py-3 text-secondary font-semibold text-sm">Discount Amount: 0৳</button>
      <div className="lg:hidden">
        {/* Action Buttons */}
        {pd?.is_stock ? (
          <div className="flex flex-col gap-2">
            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              disabled={buyingNow}
              className="bg-secondary text-white py-3 text-sm font-semibold transition-all active:translate-y-0.5 rounded-xl flex items-center justify-center disabled:opacity-70"
            >
              {buyingNow ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                "Buy Now"
              )}
            </button>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={addingToCart || isAdded}
              className="bg-primary text-white py-3 text-sm font-semibold transition-all active:translate-y-0.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {addingToCart ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Adding...</span>
                </>
              ) : isAdded ? (
                "Added!"
              ) : (
                <>
                  <ShoppingCart size={16} className="text-current" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="">
            <button disabled className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-bold cursor-not-allowed">
              Out of Stock
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
