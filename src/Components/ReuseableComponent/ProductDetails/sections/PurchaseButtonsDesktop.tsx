import { fieldsOf } from "@/lib/json";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface PurchaseButtonsDesktopProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function PurchaseButtonsDesktop({ productDetailsState, productDetails }: PurchaseButtonsDesktopProps) {
  const {
    isStockOut, handleBuyNow, buyingNow, sv, pd, preOrderLabel, handleAddToCart,
    addingToCart, isAdded, isUpcoming,
  } = productDetailsState;

  return (
    <>
      {!isStockOut ? (
        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 ">
          <button
            onClick={handleBuyNow}
            disabled={buyingNow}
            className="bg-secondary text-white py-2.5 lg:py-4 2xl:py-7 rounded-[20px] font-semibold lg:font-bold transition-all active:translate-y-0.5 cursor-pointer disabled:opacity-70"
          >
            {buyingNow ? "Processing..." : sv?.is_prebook || pd?.is_prebook ? `${preOrderLabel} (${String(fieldsOf(productDetails).booking_amount || 0)}৳)` : "Buy Now"}
          </button>

          <button
            onClick={handleAddToCart}
            disabled={addingToCart || isAdded}
            className=" rounded-[20px] bg-primary overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70"
          >
            <div className=" rounded-[20px] w-full h-full py-2.5 lg:py-4 flex justify-center items-center ">
              <span className="font-semibold lg:font-bold text-white">{addingToCart ? "Adding..." : isAdded ? "Added!" : "Add to Bag"}</span>
            </div>
          </button>
        </div>
      ) : (
        <div className="mb-4 hidden lg:block">
          <button type="button" disabled aria-disabled="true" className="w-full bg-gray-300 text-gray-600 py-2.5 lg:py-4 2xl:py-7 rounded-xl lg:rounded-[20px] font-bold cursor-not-allowed">
            {isUpcoming ? "Coming Soon" : "Stock Out"}
          </button>
        </div>
      )}
    </>
  );
}
