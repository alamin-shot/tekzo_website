import { useState } from "react";
import { lengthOpt, filterList, fieldsOf, itemAt, rec, findIndexList } from "@/lib/json";
import {
  isInStockVariant,
  attrIdOf,
} from "@/Components/ReuseableComponent/ProductDetails/productDetails.helpers";
import type { JsonRecord } from "@/types/json";

interface UseVariantSelectionParams {
  pd: JsonRecord | undefined;
  productDetails: unknown;
}

export function useVariantSelection({ pd, productDetails }: UseVariantSelectionParams) {
  const [selectedVariant, setSelectedVariant] = useState<unknown>(() => {
    if (!lengthOpt(pd?.variants)) return null;
    const inStock = filterList(fieldsOf(productDetails).variants, isInStockVariant);
    return inStock.length > 0 ? inStock[0] : itemAt(fieldsOf(productDetails).variants, 0);
  });
  // `selectedVariant?.x` reads (current render's variant)
  const sv = rec(selectedVariant);
  const [activeIndex, setActiveIndex] = useState(() => {
    if (!lengthOpt(pd?.variants) || !pd?.images) return 0;
    const inStock = filterList(fieldsOf(productDetails).variants, isInStockVariant);
    const defaultVariant = inStock.length > 0 ? inStock[0] : itemAt(fieldsOf(productDetails).variants, 0);
    const idx = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(rec(defaultVariant)?.attribute)?.id);
    return idx !== -1 ? idx : 0;
  });

  return { activeIndex, selectedVariant, sv, setSelectedVariant, setActiveIndex };
}
