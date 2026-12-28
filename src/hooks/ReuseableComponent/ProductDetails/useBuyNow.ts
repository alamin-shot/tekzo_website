import { isStockOut as isVariantStockOut } from "@/helpers/stock";
import { nextPaint } from "@/helpers/nextPaint";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { addCartItem } from "@/services/customer/cart.service";
import { fieldsOf } from "@/lib/json";
import type { useVariantSelection } from "@/hooks/ReuseableComponent/ProductDetails/useVariantSelection";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { JsonRecord } from "@/types/json";
import type { useProductPurchaseState } from "@/hooks/ReuseableComponent/ProductDetails/useProductPurchaseState";
import type { CareSelection } from "@/types/props/product";
import type { useSaveToGuestCart } from "@/hooks/ReuseableComponent/ProductDetails/useSaveToGuestCart";

type UseBuyNowParams = Pick<
  ReturnType<typeof useVariantSelection>,
  | "sv" | "selectedVariant"
> & Pick<
  ReturnType<typeof useProductPurchaseState>,
  | "buyingNow" | "setBuyingNow" | "quantity" | "router"
> & Pick<ReturnType<typeof useSaveToGuestCart>, "saveToLocalCart"> & {
  pd: JsonRecord | undefined;
  productDetails: unknown;
  selectedGiftId: unknown;
  selectedTekzoCare: CareSelection;
};

export function useBuyNow({
  sv, pd, buyingNow, setBuyingNow, selectedVariant, quantity, productDetails,
  selectedGiftId, selectedTekzoCare, saveToLocalCart, router,
}: UseBuyNowParams) {
  // Stock-out: selected variant has no stock and nothing is pre-bookable.
  const isStockOut = isVariantStockOut(sv?.stock, Boolean(sv?.is_prebook || pd?.is_prebook));

  const handleBuyNow = async () => {
    if (isStockOut) return;
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      await nextPaint();
      const user = await getAuthUser();
      const isPrebook = sv?.is_prebook || pd?.is_prebook;

      if (user) {
        await addCartItem({
          variant_id: fieldsOf(selectedVariant).id,
          quantity: quantity, // Use actual quantity for pre-booking
          ...(isPrebook || pd?.booking_amount ? { booking_amount: fieldsOf(productDetails).booking_amount || 0 } : {}),
          ...(pd?.purchase_point ? { purchase_point: fieldsOf(productDetails).purchase_point } : {}),
          ...(selectedGiftId ? { gift_id: selectedGiftId } : {}),
          ...(selectedTekzoCare?.care_id ? { care_id: selectedTekzoCare.care_id } : {}),
          ...(isPrebook ? { is_prebook: true } : {}),
        });
      } else {
        // Guest: cart item includes giftId, giftProductName, giftProductImage, tekzoCare* — no separate keys needed
        saveToLocalCart(quantity);
      }

      // Only redirect to checkout if successful
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      useShowcaseStore.getState().say(String(fieldsOf(err).message || "We couldn't start your order. Please try again or contact support."), { tone: "error" });
    } finally {
      setBuyingNow(false);
    }
  };

  return { isStockOut, handleBuyNow };
}
