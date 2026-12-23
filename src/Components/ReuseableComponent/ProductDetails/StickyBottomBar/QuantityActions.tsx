import { Minus, Plus, Loader2, Check } from "lucide-react";
import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

type QuantityActionsProps = Pick<
  ReturnType<typeof useStickyBottomBar>,
  | "isOutOfStock" | "isUpcoming" | "isPreOrder"
> & {
  onDecrement: (() => void) | undefined;
  quantity: number;
  onIncrement: (() => void) | undefined;
  onAddToCart: (() => void) | undefined;
  addingToCart: boolean;
  isAdded: boolean;
  onBuyNow: (() => void) | undefined;
  buyingNow: boolean;
};

export default function QuantityActions({
  onDecrement,
  quantity,
  onIncrement,
  onAddToCart,
  addingToCart,
  isAdded,
  isOutOfStock,
  onBuyNow,
  buyingNow,
  isUpcoming,
  isPreOrder,
}: QuantityActionsProps) {
  return (
    <div className="flex items-center gap-2.5 xl:gap-3 shrink-0">
      <div className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/90 p-1 shadow-2xs">
        <button
          type="button"
          onClick={onDecrement}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-white text-slate-700 shadow-2xs hover:text-secondary hover:shadow-xs active:scale-90 flex items-center justify-center transition-all disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:text-slate-700 disabled:hover:shadow-none cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5 stroke-[2.2]" />
        </button>
        <span className="w-8 xl:w-9 text-center text-[13px] xl:text-[13.5px] font-bold text-slate-900 select-none tracking-tight">{quantity}</span>
        <button
          type="button"
          onClick={onIncrement}
          aria-label="Increase quantity"
          className="w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-white text-slate-700 shadow-2xs hover:text-secondary hover:shadow-xs active:scale-90 flex items-center justify-center transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.2]" />
        </button>
      </div>

      <button
        type="button"
        onClick={onAddToCart}
        disabled={addingToCart || isAdded || isOutOfStock}
        className="bg-primary hover:bg-[#d04b33] active:bg-[#bd3f28] text-white font-semibold text-xs xl:text-[13.5px] px-5 xl:px-7 py-2.5 xl:py-3 rounded-full transition-all duration-200 active:scale-[0.98] shadow-xs hover:shadow flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {addingToCart ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            <span>Adding...</span>
          </>
        ) : isAdded ? (
          <>
            <Check className="w-4 h-4 text-white stroke-[2.5]" />
            <span>Added to cart</span>
          </>
        ) : (
          <span>Add to cart</span>
        )}
      </button>

      <button
        type="button"
        onClick={isOutOfStock ? undefined : onBuyNow}
        disabled={buyingNow || isOutOfStock}
        aria-disabled={buyingNow || isOutOfStock}
        className="bg-secondary hover:bg-[#0b6b71] active:bg-[#095b60] text-white font-semibold text-xs xl:text-[13.5px] px-6 xl:px-8 py-2.5 xl:py-3 rounded-full transition-all duration-200 active:scale-[0.98] shadow-xs hover:shadow flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed"
      >
        {buyingNow ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            <span>Processing...</span>
          </>
        ) : isOutOfStock ? (
          <span>{isUpcoming ? "Coming Soon" : "Stock Out"}</span>
        ) : isPreOrder ? (
          <span>{isUpcoming ? "Pre-book" : "Pre-Order Now"}</span>
        ) : (
          <span>Buy Now</span>
        )}
      </button>
    </div>
  );
}
