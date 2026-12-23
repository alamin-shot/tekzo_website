import type { useStickyBottomBar } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBar";

export interface PurchaseActionsBarProps {
  stickyBottomBar: ReturnType<typeof useStickyBottomBar>;
  selectedGiftId: unknown;
  onGiftSelect: ((giftId: unknown) => void) | undefined;
  onDecrement: (() => void) | undefined;
  quantity: number;
  onIncrement: (() => void) | undefined;
  onAddToCart: (() => void) | undefined;
  addingToCart: boolean;
  isAdded: boolean;
  onBuyNow: (() => void) | undefined;
  buyingNow: boolean;
}
