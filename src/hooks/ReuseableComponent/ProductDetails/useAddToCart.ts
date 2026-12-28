import { nextPaint } from "@/helpers/nextPaint";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { addCartItem } from "@/services/customer/cart.service";
import { fieldsOf, rec } from "@/lib/json";
import { pushDataLayer } from "@/tracking/dataLayer";
import { fireCartAdded } from "@/context/CounterContext";
import type { useProductPurchaseState } from "@/hooks/ReuseableComponent/ProductDetails/useProductPurchaseState";
import type { useVariantSelection } from "@/hooks/ReuseableComponent/ProductDetails/useVariantSelection";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { JsonRecord } from "@/types/json";
import type { useSaveToGuestCart } from "@/hooks/ReuseableComponent/ProductDetails/useSaveToGuestCart";
import type { CareSelection } from "@/types/props/product";

type UseAddToCartParams = Pick<
  ReturnType<typeof useVariantSelection>,
  | "sv" | "selectedVariant"
> & Pick<ReturnType<typeof useSaveToGuestCart>, "saveToLocalCart"> & {
  productPurchaseState: ReturnType<typeof useProductPurchaseState>;
  pd: JsonRecord | undefined;
  productDetails: unknown;
  selectedGiftId: unknown;
  selectedTekzoCare: CareSelection;
};

export function useAddToCart({
  productPurchaseState, sv, pd, saveToLocalCart, selectedVariant, productDetails,
  selectedGiftId, selectedTekzoCare,
}: UseAddToCartParams) {
  const { addingToCart, isAdded, setAddingToCart, quantity, setIsAdded } = productPurchaseState;

  const handleAddToCart = async () => {
    if (addingToCart || isAdded) return;
    setAddingToCart(true);
    try {
      await nextPaint();
      const user = await getAuthUser();
      const isPrebook = sv?.is_prebook || pd?.is_prebook;

      // F1: guests add to the guest cart instead of being sent to /login
      if (!user) saveToLocalCart(quantity);
      else await addCartItem({
        variant_id: fieldsOf(selectedVariant).id,
        quantity: quantity, // Use actual quantity for pre-booking
        ...(isPrebook || pd?.booking_amount ? { booking_amount: fieldsOf(productDetails).booking_amount || 0 } : {}),
        ...(pd?.purchase_point ? { purchase_point: fieldsOf(productDetails).purchase_point } : {}),
        ...(selectedGiftId ? { gift_id: selectedGiftId } : {}),
        ...(selectedTekzoCare?.care_id ? { care_id: selectedTekzoCare.care_id } : {}),
        ...(isPrebook ? { is_prebook: true } : {}),
      });

      // GTM Event
      pushDataLayer({
        event: "add_to_cart",
        ecommerce: {
          currency: "BDT",
          value: isPrebook ? fieldsOf(productDetails).booking_amount || 0 : sv?.regular_price || 0,
          items: [
            {
              item_id: pd?.id,
              item_name: pd?.product_name,
              item_brand: rec(pd?.brand)?.name,
              item_category: rec(pd?.category)?.name,
              item_variant: sv?.sku,
              quantity: quantity,
              price: isPrebook ? fieldsOf(productDetails).booking_amount || 0 : sv?.regular_price || 0,
            },
          ],
        },
      });

      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } catch (err) {
      console.error("Add to Cart Error:", err);
      useShowcaseStore.getState().say(String(fieldsOf(err).message || "We couldn't add this to your cart. Please try again."), { tone: "error" });
    } finally {
      setAddingToCart(false);
    }
  };

  return { handleAddToCart };
}
