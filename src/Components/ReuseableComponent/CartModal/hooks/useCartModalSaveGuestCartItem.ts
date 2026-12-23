import {
  filterOpt,
  attrIdOf,
  isInStockVariant,
} from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import { findList, fieldsOf, rec, itemOpt } from "@/lib/json";
import {
  GUEST_CART_MAX_QUANTITY,
  readGuestCartList,
  mergeGuestItem,
  writeGuestCart,
} from "@/lib/guestCart";
import type { GuestCartItem } from "@/types/cart";
import type { useCartModalState } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalState";

interface UseCartModalSaveGuestCartItemParams {
  cartModalState: ReturnType<typeof useCartModalState>;
}

export function useCartModalSaveGuestCartItem({ cartModalState }: UseCartModalSaveGuestCartItemParams) {
  const {
    productData, pdx, setSelectedColorId, setVariantOptions, setSelectedVariant,
    setQuantity, selectedVariant, quantity, sv,
  } = cartModalState;

  const handleSelectColor = (colorId: unknown) => {
    if (!productData) return;
    const variantsForColor =
      filterOpt(pdx?.variants, (v) => attrIdOf(v) === colorId) || [];

    // Automatically select the first in-stock variant for the new color
    const bestVariant =
      variantsForColor.find(isInStockVariant) ||
      variantsForColor[0];

    setSelectedColorId(colorId);
    setVariantOptions(variantsForColor);
    setSelectedVariant(bestVariant);
  };

  const handleSelectVariant = (variantId: string) => {
    const active = findList(
      fieldsOf(productData).variants,
      (v) => String(fieldsOf(v).id) === String(variantId),
    );
    if (active) setSelectedVariant(active);
  };

  const handleQuantity = (direction: "down" | "up") => {
    setQuantity((prev) =>
      direction === "down" ? Math.max(1, prev - 1) : Math.min(GUEST_CART_MAX_QUANTITY, prev + 1),
    );
  };

  // Guest cart line for the selected variant (F1: used by Add To Cart and Buy Now).
  const saveGuestCartItem = () => {
    const cart = readGuestCartList("findIndex");
    const variant = fieldsOf(selectedVariant);
    const product = fieldsOf(productData);
    const matchesItem = (item: unknown) => fieldsOf(item).variantId === variant.id;
    // `x > 0` and `-` convert to numbers, as Number() does
    const offerPrice =
      variant.final_price ||
      (Number(variant.discount_amount) > 0
        ? Math.max(0, Number(variant.regular_price || 0) - Number(variant.discount_amount || 0))
        : variant.regular_price) ||
      0;
    const cartItem: GuestCartItem = {
      slug: product.slug,
      productId: product.id,
      variantId: variant.id,
      quantity,
      productName: product.product_name,
      productImage: rec(variant.attribute)?.image || product.product_image || rec(itemOpt(product.images, 0))?.image_path || "",
      variantPrice: offerPrice,
      regularPrice: variant.regular_price || 0,
      maxRetailPrice: product.max_retail_price || product.regular_price || variant.regular_price || 0,
      variantAttr: variant.attribute_value || "",
      variantSku: sv?.sku || "",
      productBrand: rec(pdx?.brand)?.name || "",
      productCategory: rec(pdx?.category)?.name || "",
      bookingAmount: product.booking_amount || 0,
    };
    mergeGuestItem(cart, matchesItem, cartItem, quantity);
    writeGuestCart(cart);
  };

  return { saveGuestCartItem, handleSelectColor, handleSelectVariant, handleQuantity };
}
