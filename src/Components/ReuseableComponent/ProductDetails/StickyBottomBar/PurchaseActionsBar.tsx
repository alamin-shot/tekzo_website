import DesktopSingleRow from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/DesktopSingleRow";
import type { PurchaseActionsBarProps } from "@/types/components/ReuseableComponent/ProductDetails/StickyBottomBar/PurchaseActionsBar/couponSaveCopiedSection.types";
import MobilePurchaseRows from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/PurchaseActionsBar/MobilePurchaseRows";

export default function PurchaseActionsBar({
  stickyBottomBar,
  selectedGiftId,
  onGiftSelect,
  onDecrement,
  quantity,
  onIncrement,
  onAddToCart,
  addingToCart,
  isAdded,
  onBuyNow,
  buyingNow,
}: PurchaseActionsBarProps) {
  const {
    setting, isUpcoming, regularPrice, displayPrice, hasOffer, isPreOrder, isEmiDisabled,
    handleOpenEmi, isOutOfStock,
  } = stickyBottomBar;

  return (
    <aside
      aria-label="Product Purchase Actions"
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-[0_-6px_25px_rgba(0,0,0,0.04)] select-none font-sans"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Desktop Single Row */}
        <DesktopSingleRow
          stickyBottomBar={stickyBottomBar}
          selectedGiftId={selectedGiftId}
          onGiftSelect={onGiftSelect}
          onDecrement={onDecrement}
          quantity={quantity}
          onIncrement={onIncrement}
          onAddToCart={onAddToCart}
          addingToCart={addingToCart}
          isAdded={isAdded}
          onBuyNow={onBuyNow}
          buyingNow={buyingNow}
        />

        <MobilePurchaseRows
          setting={setting}
          onDecrement={onDecrement}
          quantity={quantity}
          onIncrement={onIncrement}
          isUpcoming={isUpcoming}
          regularPrice={regularPrice}
          displayPrice={displayPrice}
          hasOffer={hasOffer}
          isPreOrder={isPreOrder}
          isEmiDisabled={isEmiDisabled}
          handleOpenEmi={handleOpenEmi}
          onAddToCart={onAddToCart}
          addingToCart={addingToCart}
          isAdded={isAdded}
          isOutOfStock={isOutOfStock}
          onBuyNow={onBuyNow}
          buyingNow={buyingNow}
        />
      </div>
    </aside>
  );
}
