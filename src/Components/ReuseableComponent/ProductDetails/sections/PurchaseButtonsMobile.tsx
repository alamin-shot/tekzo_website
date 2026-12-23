import { fieldsOf } from "@/lib/json";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface PurchaseButtonsMobileProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function PurchaseButtonsMobile({ productDetailsState, productDetails }: PurchaseButtonsMobileProps) {
  const {
    isStockOut, handleBuyNow, buyingNow, sv, pd, preOrderLabel, handleAddToCart,
    addingToCart, isAdded, isUpcoming,
  } = productDetailsState;

  return (
    <>
      {!isStockOut ? (
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4">
          <button
            onClick={handleBuyNow}
            disabled={buyingNow}
            className="bg-secondary text-white py-3 text-sm font-semibold transition-all active:translate-y-0.5 rounded-xl flex items-center justify-center disabled:opacity-70"
          >
            {buyingNow ? "Processing..." : sv?.is_prebook || pd?.is_prebook ? `${preOrderLabel} (${String(fieldsOf(productDetails).booking_amount || 0)}৳)` : "Buy Now"}
          </button>

          <button
            onClick={handleAddToCart}
            disabled={addingToCart || isAdded}
            className="relative rounded-xl bg-primary overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70 flex"
          >
            <div className=" rounded-[11px] w-full py-3 flex justify-center items-center relative">
              <span className="font-semibold text-sm text-white">{addingToCart ? "Adding..." : isAdded ? "Added!" : "Add to Bag"}</span>
            </div>
          </button>
        </div>
      ) : (
        <div className="lg:hidden">
          <button type="button" disabled aria-disabled="true" className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-semibold text-sm cursor-not-allowed flex items-center justify-center">
            {isUpcoming ? "Coming Soon" : "Stock Out"}
          </button>
        </div>
      )}
    </>
  );
}
