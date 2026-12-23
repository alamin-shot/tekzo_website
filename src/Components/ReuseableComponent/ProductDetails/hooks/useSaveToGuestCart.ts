import { readGuestCartList, replaceGuestItem, writeGuestCart } from "@/lib/guestCart";
import { fieldsOf, rec, findList, itemOpt } from "@/lib/json";
import type { GuestCartItem } from "@/types/cart";
import type { useVariantSelection } from "@/Components/ReuseableComponent/ProductDetails/hooks/useVariantSelection";
import type { JsonRecord } from "@/types/json";
import type { CareSelection } from "@/types/props/product";

type UseSaveToGuestCartParams = Pick<
  ReturnType<typeof useVariantSelection>,
  | "selectedVariant" | "sv"
> & {
  productDetails: unknown;
  pd: JsonRecord | undefined;
  selectedGiftId: unknown;
  selectedTekzoCare: CareSelection;
};

export function useSaveToGuestCart({ productDetails, selectedVariant, pd, selectedGiftId, sv, selectedTekzoCare }: UseSaveToGuestCartParams) {
  const saveToLocalCart = (quantity = 1) => {
    const cart = readGuestCartList("findIndex");
    const matchesItem = (item: unknown) => fieldsOf(item).slug === fieldsOf(productDetails).slug && fieldsOf(item).variantId === fieldsOf(selectedVariant).id;

    const giftList = pd?.gift_products;
    const selectedGiftObj = rec(selectedGiftId ? (giftList === null || giftList === undefined ? undefined : findList(giftList, (g) => String(fieldsOf(g).gift_id) === String(selectedGiftId))) : null);

    const isPrebook = sv?.is_prebook || pd?.is_prebook;
    // `productDetails.x` / `selectedVariant.x` — throw for null, as before
    const product = fieldsOf(productDetails);
    const variant = fieldsOf(selectedVariant);

    const cartItem: GuestCartItem = {
      slug: product.slug,
      productId: product.id,
      variantId: variant.id,
      quantity: quantity, // Use actual quantity for pre-booking
      // Cache product info so checkout page doesn't need to re-fetch from API
      productName: product.product_name,
      productImage: rec(variant.attribute)?.image || product.product_image || rec(itemOpt(product.images, 0))?.image_path || "",
      variantPrice:
        variant.final_price ||
        (Number(variant.discount_amount) > 0 ? Math.max(0, Number(variant.regular_price || 0) - Number(variant.discount_amount || 0)) : variant.regular_price) ||
        0,
      regularPrice: variant.regular_price || 0,
      maxRetailPrice: product.max_retail_price || product.regular_price || variant.regular_price || 0,
      variantAttr: variant.attribute_value || "",
      variantSku: sv?.sku || "",
      productBrand: rec(pd?.brand)?.name || "",
      productCategory: rec(pd?.category)?.name || "",
      bookingAmount: product.booking_amount || 0,
      ...(isPrebook ? { is_prebook: true } : {}),
      ...(selectedGiftId
        ? {
            giftId: String(selectedGiftId),
            // Gift product data stored in cart item — no separate localStorage key needed
            giftProductName: rec(selectedGiftObj?.product)?.product_name || "",
            giftProductImage: rec(selectedGiftObj?.product)?.product_image || "",
          }
        : {}),
      ...(selectedTekzoCare?.care_id
        ? {
            tekzoCareId: selectedTekzoCare.care_id,
            tekzoCareAmount: selectedTekzoCare.amount,
            tekzoCarePlanName: selectedTekzoCare.planName,
          }
        : {}),
    };

    replaceGuestItem(cart, matchesItem, cartItem);

    writeGuestCart(cart);
  };

  return { saveToLocalCart };
}
