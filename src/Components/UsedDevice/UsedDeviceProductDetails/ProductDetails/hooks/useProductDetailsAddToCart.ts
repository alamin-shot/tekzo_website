import { getAuthUser } from "@/utils/getAuthUser";
import type { JsonRecord } from "@/types/json";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { fireCartAdded } from "@/context/CounterContext";
import { fieldsOf } from "@/lib/json";
import type { useProductDetailsEffects } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsEffects";
import type { CareSelection } from "@/types/props/product";
import type { useProductDetailsSaveToLocalCart } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsSaveToLocalCart";

type UseProductDetailsAddToCartParams = Pick<ReturnType<typeof useProductDetailsSaveToLocalCart>, "saveToLocalCart"> & {
  productDetailsEffects: ReturnType<typeof useProductDetailsEffects>;
  pd: JsonRecord | undefined;
  selectedGift: unknown;
  selectedCare: CareSelection;
};

export function useProductDetailsAddToCart({ productDetailsEffects, pd, selectedGift, selectedCare, saveToLocalCart }: UseProductDetailsAddToCartParams) {
  const {
    buyingNow, setBuyingNow, quantity, router, addingToCart, isAdded, setAddingToCart,
    setIsAdded,
  } = productDetailsEffects;

  const handleBuyNow = async () => {
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      const user = await getAuthUser();
      if (user) {
        const cartPayload: JsonRecord = {
          variant_id: pd?.product_variant_id,
          pre_owned_id: pd?.id,
          quantity,
          ...(pd?.booking_amount ? { booking_amount: pd.booking_amount } : {}),
          ...(pd?.purchase_point ? { purchase_point: pd.purchase_point } : {}),
        };
        if (selectedGift) cartPayload.gift_id = selectedGift;
        if (selectedCare?.care_id) cartPayload.care_id = selectedCare.care_id;
        await clientFetchAPI(`/customer/carts`, "POST", cartPayload);
      } else {
        saveToLocalCart(quantity);
      }
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      saveToLocalCart(quantity);
      router.push("/checkout");
    } finally {
      setBuyingNow(false);
    }
  };

  const handleAddToCart = async () => {
    if (addingToCart || isAdded) return;
    setAddingToCart(true);

    try {
      const user = await getAuthUser();

      const cartPayload: JsonRecord = {
        variant_id: pd?.product_variant_id,
        pre_owned_id: pd?.id,
        quantity,
        ...(pd?.booking_amount ? { booking_amount: pd.booking_amount } : {}),
        ...(pd?.purchase_point ? { purchase_point: pd.purchase_point } : {}),
      };
      if (selectedGift) cartPayload.gift_id = selectedGift;
      if (selectedCare?.care_id) cartPayload.care_id = selectedCare.care_id;

      // F1: guests add to the guest cart instead of being sent to /login
      if (!user) saveToLocalCart(quantity);
      else await clientFetchAPI(`/customer/carts`, "POST", cartPayload);

      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } catch (err) {
      console.error("Add to Cart Error:", err);
      // Show error message to user
      alert(fieldsOf(err).message || "Failed to add item to cart. Please try again.");
    } finally {
      setAddingToCart(false);
    }
  };

  return { handleBuyNow, handleAddToCart };
}
