import {
  attrsFind,
  attrName,
} from "@/Components/PreownedDevice/DeviceCard/deviceCard.helpers";
import { requireString, fieldsOf } from "@/lib/json";
import {
  readGuestCartList,
  hasPreOwnedItem,
  incrementOrAddGuestItem,
  writeGuestCart,
} from "@/lib/guestCart";
import type { GuestCartItem } from "@/types/cart";
import type { JsonRecord } from "@/types/json";

interface UseDeviceCardSaveToLocalCartParams {
  listing: unknown;
  lst: JsonRecord | undefined;
}

export function useDeviceCardSaveToLocalCart({ listing, lst }: UseDeviceCardSaveToLocalCartParams) {
  // Extract quality level from condition (e.g., "Excellent - Pre-Owned" -> "Excellent")
  const getQualityLevel = () => {
    const conditionAttr = attrsFind(
      listing, (a) => attrName(a) === "Condition",
    );
    if (!conditionAttr) return null;
    // `.split` on a non-string value threw; kept
    const quality = requireString(fieldsOf(conditionAttr).value).split(" - ")[0]; // Extract "Excellent" from "Excellent - Pre-Owned"
    return quality;
  };

  const qualityLevel = getQualityLevel();

  const regularPrice = Math.trunc(Number(lst?.regular_price) || 0);
  const finalPrice = Math.trunc(
    Number(lst?.final_price ?? lst?.regular_price) || 0,
  );
  const hasDiscount =
    Number(lst?.discount_amount) > 0 && !!lst?.discount_label;

  const saveToLocalCart = (quantity = 1) => {
    const cart = readGuestCartList("some");
    // `id?.toString()` (String() for a non-nullish id)
    const slug = lst?.slug || (lst?.id === null || lst?.id === undefined ? undefined : String(lst.id));

    // Check if pre_owned_id already exists in cart
    const preOwnedExists = hasPreOwnedItem(cart, lst?.id);

    // If pre_owned_id already exists, don't add it again
    if (preOwnedExists) {
      return;
    }

    const matchesItem = (item: unknown) => fieldsOf(item).slug === slug && fieldsOf(item).variantId === lst?.id;
    incrementOrAddGuestItem(cart, matchesItem, quantity, (): GuestCartItem => {
      const productImage = lst?.product_image || "";
      return {
        slug: slug,
        productId: lst?.product_id || 0,
        variantId: lst?.id,
        productVariantId: lst?.product_variant_id || 0,
        quantity,
        pre_owned_id: lst?.id,
        productName: lst?.product_name || "",
        productImage,
        variantPrice: lst?.final_price ?? lst?.regular_price ?? 0,
        regularPrice: lst?.regular_price ?? lst?.final_price ?? 0,
      };
    });
    writeGuestCart(cart);
  };

  return { saveToLocalCart, qualityLevel, finalPrice, hasDiscount, regularPrice };
}
