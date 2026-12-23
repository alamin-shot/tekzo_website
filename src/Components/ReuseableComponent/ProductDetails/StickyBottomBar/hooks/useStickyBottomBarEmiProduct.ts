import { addJs } from "@/lib/json";
import { isUpcomingFlag, isStockOut } from "@/utils/stock";
import type { JsonRecord } from "@/types/json";
import type { useStickyBottomBarCopyCoupon } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBarCopyCoupon";
import type { useStickyBottomBarState } from "@/Components/ReuseableComponent/ProductDetails/StickyBottomBar/hooks/useStickyBottomBarState";

type UseStickyBottomBarEmiProductParams = Pick<
  ReturnType<typeof useStickyBottomBarCopyCoupon>,
  | "basePriceWithoutCare" | "baseFinalPrice" | "isPreOrder"
> & Pick<
  ReturnType<typeof useStickyBottomBarState>,
  | "pd" | "setHasOpenedEmi" | "setIsEmiOpen" | "variant"
> & {
  care: JsonRecord | undefined;
  productDetails: unknown;
  selectedVariant: unknown;
};

export function useStickyBottomBarEmiProduct({
  care, basePriceWithoutCare, baseFinalPrice, pd, isPreOrder, setHasOpenedEmi,
  setIsEmiOpen, variant, productDetails, selectedVariant,
}: UseStickyBottomBarEmiProductParams) {
  const careAmount = care?.care_id ? care?.amount || 0 : 0;
  const regularPrice = addJs(basePriceWithoutCare, careAmount);
  const offerPrice = addJs(baseFinalPrice, careAmount);
  // Coming soon: the price is the expected price (no discount); labels never say "Stock Out".
  const isUpcoming = isUpcomingFlag(pd?.is_upcoming);
  const hasOffer = !isUpcoming && Number(basePriceWithoutCare) > 0 && basePriceWithoutCare !== baseFinalPrice && Number(baseFinalPrice) > 0;
  const bookingAmount = pd?.booking_amount || 0;
  const displayPrice = isPreOrder ? bookingAmount : hasOffer ? offerPrice : regularPrice;

  // EMI disabled if product price is less than 5000
  const payablePrice = hasOffer ? offerPrice : regularPrice;
  const isEmiDisabled = Number(payablePrice) < 5000;

  const handleOpenEmi = () => {
    if (isEmiDisabled) return;
    setHasOpenedEmi(true);
    setIsEmiOpen(true);
  };

  const isOutOfStock = isStockOut(variant?.stock, Boolean(variant?.is_prebook || pd?.is_prebook));

  const emiProduct = {
    ...Object.assign({}, productDetails || {}),
    ...Object.assign({}, selectedVariant || {}),
    final_price: displayPrice,
    regular_price: regularPrice,
    discount_amount: hasOffer ? Number(regularPrice) - Number(displayPrice) : 0,
  };

  return {
    isUpcoming, regularPrice, displayPrice, hasOffer, isEmiDisabled, handleOpenEmi,
    isOutOfStock, emiProduct,
  };
}
