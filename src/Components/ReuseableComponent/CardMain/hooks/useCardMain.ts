import { useCardMainState } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMainState";
import { useCardMainCompare } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMainCompare";
import { useCardMainCalculateDiscount } from "@/Components/ReuseableComponent/CardMain/hooks/useCardMainCalculateDiscount";

interface UseCardMainParams {
  product: unknown;
  productData: unknown;
  link: unknown;
  image: unknown;
  rawCurrentPrice: unknown;
  rawOriginalPrice: unknown;
  isPreOrderProp: unknown;
  preOrderPriceProp: unknown;
  isUpcomingProp: unknown;
  isStock: unknown;
  from: unknown;
  badge: unknown;
  categoryPageLink: unknown;
  category: unknown;
  discountPercentage: unknown;
  fromCategory: unknown;
  brandLink: unknown;
  quantity: unknown;
}

export function useCardMain({
  product, productData, link, image, rawCurrentPrice, rawOriginalPrice, isPreOrderProp,
  preOrderPriceProp, isUpcomingProp, isStock, from, badge, categoryPageLink, category,
  discountPercentage, fromCategory, brandLink, quantity,
}: UseCardMainParams) {
  const cardMainState = useCardMainState({ product, productData });
  const {
    isComparing, setIsModalOpen, isModalOpen, hasOpenedCart, imageRef, setImageLoaded, p,
    imageLoaded,
  } = cardMainState;

  const cardMainCompare = useCardMainCompare({
    cardMainState, link, product, productData, image, rawCurrentPrice, rawOriginalPrice,
    isPreOrderProp, preOrderPriceProp, isUpcomingProp, isStock,
  });
  const {
    originalPrice, currentPrice, isUpcoming, showPreOrderPrice, cardStockOut, isPreOrder,
    preOrderPrice, handleCompare, openCartModal,
  } = cardMainCompare;

  const {
    warrantyBadge, productHref, hasLabel, categoryPageCond, categoryCond, hasStripContent,
    shownBadge, brand, couponCond, originalPriceCond, discountCond, discountPercentageCalc,
    preOwnedLinkAttrs, buyLabel,
  } = useCardMainCalculateDiscount({
    cardMainCompare, from, badge, categoryPageLink, category, p, discountPercentage,
    isStock, fromCategory, brandLink, quantity, link,
  });

  return {
    p, warrantyBadge, imageLoaded, productHref, imageRef, setImageLoaded, hasLabel,
    categoryPageCond, categoryCond, hasStripContent, shownBadge, brand, couponCond,
    isUpcoming, currentPrice, showPreOrderPrice, preOrderPrice, originalPriceCond,
    originalPrice, discountCond, discountPercentageCalc, preOwnedLinkAttrs, isPreOrder,
    handleCompare, isComparing, cardStockOut, openCartModal, buyLabel, hasOpenedCart,
    isModalOpen, setIsModalOpen,
  };
}
