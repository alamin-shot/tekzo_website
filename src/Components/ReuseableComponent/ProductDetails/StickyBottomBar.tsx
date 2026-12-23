"use client";

import dynamic from "next/dynamic";
import EmiModalContent from "./EMI/EmiModalContent";
import type { StickyBottomBarProps } from "@/types/props/product";
import { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";
import PurchaseActionsBar from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/PurchaseActionsBar";

const EmiModal = dynamic(() => import("./EMI/EmiModal"), { ssr: false });

export default function StickyBottomBar({
  productDetails,
  companySetting,
  selectedVariant,
  quantity = 1,
  onIncrement,
  onDecrement,
  onAddToCart,
  onBuyNow,
  addingToCart = false,
  isAdded = false,
  buyingNow = false,
  selectedTekzoCare = null,
  selectedGiftId = "",
  onGiftSelect,
}: StickyBottomBarProps) {
  const stickyBottomBar = useStickyBottomBar({ productDetails, selectedVariant, companySetting, selectedGiftId, selectedTekzoCare });
  const { isEmiDisabled, hasOpenedEmi, isEmiOpen, setIsEmiOpen, emiProduct } = stickyBottomBar;

  return (
    <>
      <PurchaseActionsBar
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

      {!isEmiDisabled && hasOpenedEmi && (
        <EmiModal isOpen={isEmiOpen} onClose={() => setIsEmiOpen(false)}>
          <div className="p-4 lg:p-6 cursor-auto">
            <EmiModalContent product={emiProduct} />
          </div>
        </EmiModal>
      )}
    </>
  );
}
