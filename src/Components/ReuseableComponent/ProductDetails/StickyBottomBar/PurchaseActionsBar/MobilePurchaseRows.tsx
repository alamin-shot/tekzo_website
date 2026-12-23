import QuantityDeliveryRow from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/QuantityDeliveryRow";
import { localeOpt } from "@/lib/json";
import { ChevronRight, Loader2, Check } from "lucide-react";
import type { MobilePurchaseRowsProps } from "@/types/components/ReuseableComponent/ProductDetails/StickyBottomBar/PurchaseActionsBar/MobilePurchaseRows/bDTExpectedBDTSection.types";

export default function MobilePurchaseRows({
  setting,
  onDecrement,
  quantity,
  onIncrement,
  isUpcoming,
  regularPrice,
  displayPrice,
  hasOffer,
  isPreOrder,
  isEmiDisabled,
  handleOpenEmi,
  onAddToCart,
  addingToCart,
  isAdded,
  isOutOfStock,
  onBuyNow,
  buyingNow,
}: MobilePurchaseRowsProps) {
  return (
    <div className="flex lg:hidden flex-col gap-2.5">
      <QuantityDeliveryRow
        setting={setting}
        onDecrement={onDecrement}
        quantity={quantity}
        onIncrement={onIncrement}
      />

      <div className="flex items-center justify-between gap-2.5">
        <div className="flex flex-col min-w-[95px] shrink-0">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-bold text-slate-950 tracking-tight leading-tight">{localeOpt(isUpcoming ? regularPrice : displayPrice)} BDT</span>
            {isUpcoming && <span className="expected-tag text-[10px]">Expected</span>}
            {hasOffer && !isPreOrder && <span className="text-[11px] text-slate-400 line-through">{localeOpt(regularPrice)} BDT</span>}
          </div>
          {isEmiDisabled ? (
            <span title="EMI is only available for purchases of 5,000 BDT or more" className="text-[11px] font-medium text-slate-400 cursor-not-allowed leading-none mt-1 select-none text-left">
              EMI Unavailable
            </span>
          ) : (
            <button
              type="button"
              onClick={handleOpenEmi}
              className="text-[11px] font-semibold text-secondary hover:underline cursor-pointer leading-none mt-1 flex items-center gap-0.5 text-left"
            >
              <span>EMI Available</span>
              <ChevronRight className="w-2.5 h-2.5 stroke-[2.5]" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <button
            type="button"
            onClick={onAddToCart}
            disabled={addingToCart || isAdded || isOutOfStock}
            className="flex-1 max-w-[140px] bg-primary hover:bg-[#d04b33] text-white font-semibold text-xs sm:text-sm py-2 px-3 rounded-full transition-all active:scale-[0.98] shadow-xs flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
          >
            {addingToCart ? <Loader2 className="w-3.5 h-3.5 animate-spin text-white" /> : isAdded ? <Check className="w-3.5 h-3.5 text-white stroke-[2.5]" /> : null}
            <span className="truncate">{isAdded ? "Added" : "Add to cart"}</span>
          </button>

          <button
            type="button"
            onClick={isOutOfStock ? undefined : onBuyNow}
            disabled={buyingNow || isOutOfStock}
            aria-disabled={buyingNow || isOutOfStock}
            className="flex-1 max-w-[150px] bg-secondary hover:bg-[#0b6b71] text-white font-semibold text-xs sm:text-sm py-2 px-3.5 rounded-full transition-all active:scale-[0.98] shadow-xs flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 disabled:bg-slate-300 disabled:text-slate-500"
          >
            {buyingNow ? <Loader2 className="w-3.5 h-3.5 animate-spin text-white" /> : null}
            <span className="truncate">{isOutOfStock ? (isUpcoming ? "Coming Soon" : "Stock Out") : isPreOrder ? (isUpcoming ? "Pre-book" : "Pre-Order") : "Buy Now"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
