import { useEffect } from "react";
import { fieldsOf, lengthOpt, rec, itemAt } from "@/lib/json";
import type { useProductPurchaseState } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductPurchaseState";
import type { JsonRecord } from "@/types/json";

type UseProductSelectionEffectsParams = Pick<
  ReturnType<typeof useProductPurchaseState>,
  | "variantContainerDesktopRef" | "variantContainerRef" | "selectedGiftId"
  | "setSelectedGiftId"
> & {
  selectedVariant: unknown;
  pd: JsonRecord | undefined;
  productDetails: unknown;
};

export function useProductSelectionEffects({
  variantContainerDesktopRef, variantContainerRef, selectedVariant, selectedGiftId, pd,
  productDetails, setSelectedGiftId,
}: UseProductSelectionEffectsParams) {
  useEffect(() => {
    const ref = variantContainerDesktopRef.current || variantContainerRef.current;
    if (selectedVariant && ref) {
      const activeElement = ref.querySelector(`[data-id="${String(fieldsOf(selectedVariant).id)}"]`);
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [selectedVariant, variantContainerDesktopRef, variantContainerRef]);

  useEffect(() => {
    localStorage.removeItem("userGiftData");
  }, []);

  // Default to the first gift whenever none is chosen (during render; only
  // when that gift has an id, so this always settles).
  if (!selectedGiftId && Number(lengthOpt(pd?.gift_products)) > 0) {
    const firstGiftId = rec(itemAt(fieldsOf(productDetails).gift_products, 0))?.gift_id;
    if (firstGiftId) setSelectedGiftId(firstGiftId);
  }
}
