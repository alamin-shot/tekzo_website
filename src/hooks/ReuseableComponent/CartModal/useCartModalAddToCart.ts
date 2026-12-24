import { nextPaint } from "@/helpers/nextPaint";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { addCartItem } from "@/services/customer/cart.service";
import { fieldsOf, rec, requireString } from "@/lib/json";
import type { AddToCartEvent } from "@/types/tracking";
import { pushDataLayer } from "@/tracking/dataLayer";
import { fireCartAdded } from "@/context/CounterContext";
import type { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";
import type { useCartModalSaveGuestCartItem } from "@/hooks/ReuseableComponent/CartModal/useCartModalSaveGuestCartItem";
import type { JsonRecord } from "@/types/json";

type UseCartModalAddToCartParams = Pick<ReturnType<typeof useCartModalSaveGuestCartItem>, "saveGuestCartItem"> & {
  cartModalState: ReturnType<typeof useCartModalState>;
  selectedVariant: unknown;
  sv: JsonRecord | undefined;
  setIsModalOpen: (open: boolean) => void;
};

export function useCartModalAddToCart({ cartModalState, selectedVariant, saveGuestCartItem, sv, setIsModalOpen }: UseCartModalAddToCartParams) {
  const { addingToCart, isAdded, productData, setAddingToCart, quantity, pdx, setIsAdded, router } = cartModalState;

  const handleAddToCart = async () => {
    if (addingToCart || isAdded || !productData || !selectedVariant) return;
    setAddingToCart(true);
    try {
      await nextPaint();
      const user = await getAuthUser();
      if (user) {
        await addCartItem({
          variant_id: fieldsOf(selectedVariant).id,
          quantity,
        });
      } else {
        saveGuestCartItem();
      }
      {
        const gtmPayload: AddToCartEvent = {
          event: "add_to_cart",
          ecommerce: {
            currency: "BDT",
            value: sv?.regular_price || 0,
            items: [
              {
                item_id: pdx?.id,
                item_name: pdx?.product_name,
                item_brand: rec(pdx?.brand)?.name,
                item_category: rec(pdx?.category)?.name,
                item_sku: sv?.sku,
                item_variant: sv?.attribute_value ? requireString(sv.attribute_value).split(',').join('/') : "",
                quantity,
                price: sv?.regular_price || 0,
              },
            ],
          },
        };
        pushDataLayer(gtmPayload);
        setIsAdded(true);
        fireCartAdded();
        setTimeout(() => setIsAdded(false), 2000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!productData || !selectedVariant) return;
    setAddingToCart(true);
    try {
      await nextPaint();
      const user = await getAuthUser();
      if (user) {
        await addCartItem({
          variant_id: fieldsOf(selectedVariant).id,
          quantity,
        });
      } else {
        saveGuestCartItem();
      }
      setIsModalOpen(false);
      router.push("/checkout");
    } catch (error) {
      setIsModalOpen(false);
      router.push("/checkout");
    } finally {
      setAddingToCart(false);
    }
  };

  return { handleBuyNow, handleAddToCart };
}
