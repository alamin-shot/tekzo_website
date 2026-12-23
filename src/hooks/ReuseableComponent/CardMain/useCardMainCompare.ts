import { rec } from "@/lib/json";
import { useEffect } from "react";
import { isUpcomingFlag, isStockOut } from "@/helpers/stock";
import type { useCardMainState } from "@/hooks/ReuseableComponent/CardMain/useCardMainState";
import { fetchProductResponse } from "@/services/storefront/public.service";

interface UseCardMainCompareParams {
  cardMainState: ReturnType<typeof useCardMainState>;
  link: unknown;
  product: unknown;
  productData: unknown;
  image: unknown;
  rawCurrentPrice: unknown;
  rawOriginalPrice: unknown;
  isPreOrderProp: unknown;
  preOrderPriceProp: unknown;
  isUpcomingProp: unknown;
  isStock: unknown;
}

export function useCardMainCompare({
  cardMainState, link, product, productData, image, rawCurrentPrice, rawOriginalPrice,
  isPreOrderProp, preOrderPriceProp, isUpcomingProp, isStock,
}: UseCardMainCompareParams) {
  const {
    isComparing, setIsComparing, addToCompare, router, setIsModalOpen, isModalOpen,
    hasOpenedCart, setHasOpenedCart, imageRef, setImageLoaded, p, pd,
  } = cardMainState;

  // /compare renders specifications/variants/images, which listing data
  // lacks — fetch the full product first (same endpoint the compare page uses).
  const handleCompare = async () => {
    if (isComparing) return;
    setIsComparing(true);
    let details: unknown = null;
    try {
      if (link) {
        const res = await fetchProductResponse(`${link}`);
        if (res.ok) {
          const body: unknown = await res.json();
          details = rec(body)?.data ?? null;
        }
      }
    } catch (err) {
      console.error("Compare fetch failed:", err);
    }
    try {
      const toCompare = details || product || productData;
      if (toCompare) {
        addToCompare(toCompare);
        router.push("/compare");
      }
    } finally {
      setIsComparing(false);
    }
  };

  // Buy button: opens the existing CartModal.
  const openCartModal = () => setIsModalOpen(true);

  if (isModalOpen && !hasOpenedCart) {
    setHasOpenedCart(true);
  }

  // A cached image can finish loading before React attaches the onLoad
  // listener below, so that event never fires — check .complete as a fallback.
  useEffect(() => {
    if (imageRef.current?.complete) {
      setImageLoaded(true);
    }
  }, [image, imageRef, setImageLoaded]);

  const currentPrice = Math.trunc(Number(rawCurrentPrice) || 0);
  const originalPrice = Math.trunc(Number(rawOriginalPrice) || 0);

  const rawIsPreOrder = isPreOrderProp !== undefined ? isPreOrderProp : (p?.is_prebook ?? pd?.is_prebook);

  const isPreOrder = rawIsPreOrder === true || rawIsPreOrder === 1 || rawIsPreOrder === "1" || rawIsPreOrder === "true";

  const rawPreOrderPrice = preOrderPriceProp !== undefined && preOrderPriceProp !== null ? preOrderPriceProp : (p?.booking_amount ?? pd?.booking_amount);

  const hasPreOrderPrice = rawPreOrderPrice !== undefined && rawPreOrderPrice !== null && rawPreOrderPrice !== "" && !isNaN(Number(rawPreOrderPrice)) && Number(rawPreOrderPrice) > 0;

  const preOrderPrice = hasPreOrderPrice ? Math.trunc(Number(rawPreOrderPrice)) : 0;

  const showPreOrderPrice = isPreOrder === true && hasPreOrderPrice;

  // Coming soon: price is the expected price (no discount); never "Stock Out".
  const isUpcoming = isUpcomingFlag(isUpcomingProp !== undefined ? isUpcomingProp : (p?.is_upcoming ?? pd?.is_upcoming));

  // Same rule as the PDP (utils/stock). A card with no stock data at all keeps "Buy".
  const stockFlag = isStock ?? p?.is_stock ?? pd?.is_stock;
  const cardStockOut = stockFlag !== undefined && stockFlag !== null && isStockOut(stockFlag, isPreOrder);

  return {
    originalPrice, currentPrice, isUpcoming, showPreOrderPrice, cardStockOut, isPreOrder,
    preOrderPrice, handleCompare, openCartModal,
  };
}
