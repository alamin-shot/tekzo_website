import type { JsonRecord } from "@/types/json";

export interface MobilePurchaseRowsProps {
  setting: JsonRecord | undefined;
  onDecrement: (() => void) | undefined;
  quantity: number;
  onIncrement: (() => void) | undefined;
  isUpcoming: boolean;
  regularPrice: string | number;
  displayPrice: {};
  hasOffer: boolean;
  isPreOrder: boolean;
  isEmiDisabled: boolean;
  handleOpenEmi: () => void;
  onAddToCart: (() => void) | undefined;
  addingToCart: boolean;
  isAdded: boolean;
  isOutOfStock: boolean;
  onBuyNow: (() => void) | undefined;
  buyingNow: boolean;
}
