import {
  filterOpt,
  attrIdOf,
  isInStockVariant,
} from "@/helpers/ReuseableComponent/CartModal/cartModal.helpers";
import { findList, fieldsOf } from "@/lib/json";
import { GUEST_CART_MAX_QUANTITY } from "@/lib/guestCart";
import type { useCartModalState } from "@/hooks/ReuseableComponent/CartModal/useCartModalState";

interface UseCartModalSelectionParams {
  cartModalState: ReturnType<typeof useCartModalState>;
}

export function useCartModalSelection({ cartModalState }: UseCartModalSelectionParams) {
  const {
    productData, pdx, setSelectedColorId, setVariantOptions, setSelectedVariant,
    setQuantity,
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

  return { handleSelectColor, handleSelectVariant, handleQuantity };
}
