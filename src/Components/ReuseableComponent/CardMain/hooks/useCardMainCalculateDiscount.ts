import { rec } from "@/lib/json";
import type { useCardMainCompare } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMainCompare";
import type { useCardMainState } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMainState";

type UseCardMainCalculateDiscountParams = Pick<ReturnType<typeof useCardMainState>, "p"> & {
  cardMainCompare: ReturnType<typeof useCardMainCompare>;
  from: unknown;
  badge: unknown;
  categoryPageLink: unknown;
  category: unknown;
  discountPercentage: unknown;
  isStock: unknown;
  fromCategory: unknown;
  brandLink: unknown;
  quantity: unknown;
  link: unknown;
};

export function useCardMainCalculateDiscount({
  cardMainCompare, from, badge, categoryPageLink, category, p, discountPercentage, isStock,
  fromCategory, brandLink, quantity, link,
}: UseCardMainCalculateDiscountParams) {
  const { originalPrice, currentPrice, isUpcoming, showPreOrderPrice, cardStockOut, isPreOrder } = cardMainCompare;

  const calculateDiscount = (original: number, current: number) => {
    if (!original || !current || original <= current) return null;

    const discount = ((original - current) / original) * 100;

    return discount.toFixed(2);
  };

  const discountPercentageCalc = calculateDiscount(originalPrice, currentPrice);

  const showCoupon = !(from === "preOwned" || badge);

  // `a && b && <el/>` renders a falsy a/b itself (e.g. 0) — kept via nodeOf.
  const categoryPageCond = from === "categories" && categoryPageLink;
  const categoryCond = category && from !== "preOwned";
  const couponCond = showCoupon && p?.coupon;
  const originalPriceCond = !isUpcoming && !showPreOrderPrice && originalPrice && discountPercentage;
  const discountCond = !isUpcoming && !showPreOrderPrice && discountPercentage;
  // Upcoming products get a "Coming Soon" badge unless the listing already sent one.
  const shownBadge = badge || (isUpcoming && from !== "preOwned" ? "Coming Soon" : null);
  // Buy button label: an upcoming product reads "Coming Soon" (disabled) or "Pre-book".
  const buyLabel = cardStockOut ? (isUpcoming ? "Coming Soon" : "Stock Out") : isUpcoming && isPreOrder ? "Pre-book" : "Buy";
  const brand = rec(p?.brand);
  // `disabled` on the pre-owned link renders `disabled=""` on the <a>, as
  // before. It isn't a typed <a> prop, so it is passed through a spread.
  const preOwnedLinkAttrs = { disabled: !isStock };

  // The notch holds the card's label link; its left span is a concave corner (a quarter circle cut from the body colour) so it curves into the white panel.
  // The notch holds the card's label link; the row under the image only shows when it has something.
  const hasLabel = Boolean(fromCategory || from === "offer" || categoryPageCond || brandLink || categoryCond);
  const hasStripContent = Boolean(shownBadge || couponCond || (from === "preOwned" && quantity !== undefined));
  const warrantyBadge = "w-11 lg:w-[72px] 2xl:w-[88px] absolute top-2 right-2 lg:top-3 lg:right-3 z-10";
  const productHref = `/${from === "preOwned" ? "used-device" : "product"}/${link}`;

  return {
    warrantyBadge, productHref, hasLabel, categoryPageCond, categoryCond, hasStripContent,
    shownBadge, brand, couponCond, originalPriceCond, discountCond, discountPercentageCalc,
    preOwnedLinkAttrs, buyLabel,
  };
}
