import { useEffect } from "react";
import { fieldsOf, rec, itemOpt, findList } from "@/lib/json";
import {
  readGuestCartList,
  hasPreOwnedItem,
  incrementOrAddGuestItem,
  writeGuestCart,
} from "@/lib/guestCart";
import type { GuestCartItem } from "@/types/cart";
import type { useProductDetailsEffects } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetailsEffects";
import type { JsonRecord } from "@/types/json";
import type { CareSelection } from "@/types/props/product";

type UseProductDetailsSaveToLocalCartParams = Pick<ReturnType<typeof useProductDetailsEffects>, "variantContainerRef"> & {
  selectedVariant: unknown;
  pd: JsonRecord | undefined;
  selectedGift: unknown;
  selectedCare: CareSelection;
};

export function useProductDetailsSaveToLocalCart({ selectedVariant, variantContainerRef, pd, selectedGift, selectedCare }: UseProductDetailsSaveToLocalCartParams) {
  useEffect(() => {
    if (selectedVariant && variantContainerRef.current) {
      const activeElement = variantContainerRef.current.querySelector(`[data-id="${String(fieldsOf(selectedVariant).id)}"]`);
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [selectedVariant, variantContainerRef]);

  const saveToLocalCart = (quantity = 1) => {
    const cart = readGuestCartList("some");
    // `id?.toString()` (String() for a non-nullish id)
    const slug = pd?.slug || (pd?.id === null || pd?.id === undefined ? undefined : String(pd.id));

    // Check if pre_owned_id already exists in cart
    const preOwnedExists = hasPreOwnedItem(cart, pd?.id);

    // If pre_owned_id already exists, don't add it again
    if (preOwnedExists) {
      return;
    }

    const matchesItem = (item: unknown) => fieldsOf(item).slug === slug && fieldsOf(item).variantId === pd?.id;
    incrementOrAddGuestItem(cart, matchesItem, quantity, (): GuestCartItem => {
      const productImage = rec(itemOpt(pd?.images, 0))?.image_path || pd?.product_image || "";
      return {
        slug: slug,
        productId: pd?.product_id || 0,
        variantId: pd?.id,
        productVariantId: pd?.product_variant_id || 0,
        quantity,
        pre_owned_id: pd?.id,
        productName: pd?.product_name || "",
        productImage,
        variantPrice: pd?.final_price ?? pd?.regular_price ?? 0,
        regularPrice: pd?.regular_price ?? pd?.final_price ?? 0,
        bookingAmount: pd?.booking_amount || 0,
        ...(selectedGift
          ? (() => {
              const giftList = pd?.gift_products;
              const giftItem = rec(giftList === null || giftList === undefined ? undefined : findList(giftList, (g) => String(fieldsOf(g).gift_id) === String(selectedGift)));
              const gp = rec(giftItem?.product || giftItem);
              return {
                giftId: String(selectedGift),
                giftProductName: gp?.product_name || "",
                giftProductImage: gp?.product_image || "",
              };
            })()
          : {}),
        ...(selectedCare?.care_id
          ? {
              tekzoCareId: String(selectedCare.care_id),
              tekzoCarePlanName: selectedCare.planName || "",
              tekzoCareAmount: selectedCare.amount ?? 0,
            }
          : {}),
      };
    });
    writeGuestCart(cart);
  };

  return { saveToLocalCart };
}
