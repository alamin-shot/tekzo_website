import { useMemo } from "react";
import { rec, itemOpt, addJs, lengthStrict } from "@/lib/json";
import { isUpcomingFlag, formatLaunchDate } from "@/utils/stock";
import type { JsonRecord } from "@/types/json";
import type { useVariantSelection } from "@/Components/ReuseableComponent/ProductDetails/hooks/useVariantSelection";
import type { CareSelection } from "@/types/props/product";

type UseProductPricingParams = Pick<
  ReturnType<typeof useVariantSelection>,
  | "activeIndex" | "sv"
> & {
  pd: JsonRecord | undefined;
  selectedTekzoCare: CareSelection;
};

export function useProductPricing({ pd, activeIndex, sv, selectedTekzoCare }: UseProductPricingParams) {
  const currentActiveColorId = useMemo(() => rec(rec(itemOpt(pd?.images, activeIndex))?.attribute)?.id, [pd?.images, activeIndex]);

  // Pricing & offer calculation (following PricingSelector.jsx)
  const isPreOrder = Boolean(sv?.is_prebook || pd?.is_prebook);
  // Coming soon: the variant price is the expected price, with no discount.
  const isUpcoming = isUpcomingFlag(pd?.is_upcoming);
  const launchDate = isUpcoming ? formatLaunchDate(pd?.expected_launch_date) : null;
  const preOrderLabel = isUpcoming ? "Pre-book" : "Pre Order";
  const basePriceWithoutCare = sv?.regular_price || pd?.regular_price || 0;
  const baseFinalPrice = sv?.final_price || sv?.regular_price || pd?.final_price || pd?.regular_price || 0;
  const actualCareAmount = selectedTekzoCare?.care_id ? selectedTekzoCare?.amount || 0 : 0;
  const regularPrice = addJs(basePriceWithoutCare, actualCareAmount);
  const offerPrice = addJs(baseFinalPrice, actualCareAmount);
  const hasOffer = !isUpcoming && Number(basePriceWithoutCare) > 0 && basePriceWithoutCare !== baseFinalPrice && Number(baseFinalPrice) > 0;
  const hasCoupon = Boolean(rec(pd?.coupon)?.code);
  const hasGifts = Boolean(pd?.gift_products && Number(lengthStrict(pd.gift_products)) > 0);

  return {
    isUpcoming, launchDate, isPreOrder, currentActiveColorId, hasCoupon, hasGifts,
    preOrderLabel, hasOffer, basePriceWithoutCare, baseFinalPrice,
  };
}
