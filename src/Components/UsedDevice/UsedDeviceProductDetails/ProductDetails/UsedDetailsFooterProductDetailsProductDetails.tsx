import TekzoCareCard from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCareCard";
import ProductBenefitsFooter from "@/Components/ReuseableComponent/ProductDetails/ProductBenefitsFooter";
import { ShoppingCart } from "lucide-react";
import { nodeOf } from "@/lib/render";
import { fieldsOf } from "@/lib/json";
import { formatHtml } from "@/lib/formatHtml";
import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";

interface UsedDetailsFooterProductDetailsProductDetailsProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
}

export default function UsedDetailsFooterProductDetailsProductDetails({ productDetailsState, productDetails }: UsedDetailsFooterProductDetailsProductDetailsProps) {
  const {
    pd, careVariant, selectedCare, handleCareSelect, handleBuyNow, buyingNow,
    handleAddToCart, addingToCart, isAdded,
  } = productDetailsState;

  return (
    <div className="hidden lg:flex flex-col gap-6 py-4 bg-dark p-4 lg:p-8 rounded-b-[40px]">
      <div className="hidden lg:flex items-stretch gap-3">
        <div className="w-[31%]">
          <TekzoCareCard careData={pd?.cares} selectedVariant={careVariant} selectedCare={selectedCare} onCareSelect={handleCareSelect} productDetail={productDetails} />
        </div>

        <div className="flex-1 flex flex-col">
          <ProductBenefitsFooter productDetails={productDetails} product={productDetails} from={"bottom"} />
        </div>

        <button className="lg:hidden bg-white w-full rounded-xl py-3 text-secondary font-semibold text-sm">Discount Amount: 0৳</button>

        <div className="lg:hidden">
          {/* Action Buttons */}
          {pd?.is_stock ? (
            <div className="flex flex-col gap-2">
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
            <div>
              <button disabled className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-bold cursor-not-allowed">
                Out of Stock
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="flex-7 ">
        {nodeOf(fieldsOf(productDetails).description && (
          <div
            dangerouslySetInnerHTML={{
              __html: formatHtml(fieldsOf(productDetails).description),
            }}
            className="hidden lg:block max-h-[180px] overflow-auto text-gray-600 text-sm border border-gray-300 rounded-xl p-3 -mb-1 rendered-html"
          ></div>
        ))}
      </div>
    </div>
  );
}
