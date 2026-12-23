import { useState } from "react";
import {
  lengthOpt,
  filterList,
  fieldsOf,
  itemAt,
  findIndexList,
  rec,
  itemOpt,
  lengthStrict,
  findList,
} from "@/lib/json";
import {
  isInStockVariant,
  attrIdOf,
  filterOpt,
} from "@/Components/ReuseableComponent/ProductDetails/productDetails.helpers";
import type { JsonRecord } from "@/types/json";
import type { useVariantSelection } from "@/Components/ReuseableComponent/ProductDetails/hooks/useVariantSelection";
import type { useProductPurchaseState } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductPurchaseState";

type UseProductSelectionSyncParams = Pick<ReturnType<typeof useProductPurchaseState>, "setQuantity"> & {
  variantSelection: ReturnType<typeof useVariantSelection>;
  productDetails: unknown;
  pd: JsonRecord | undefined;
};

export function useProductSelectionSync({ variantSelection, productDetails, pd, setQuantity }: UseProductSelectionSyncParams) {
  const { setSelectedVariant, setActiveIndex, activeIndex, sv, selectedVariant } = variantSelection;

  // A new product (client navigation between products) resets the variant
  // and image (adjusted during render, not in an effect).
  const [syncedProduct, setSyncedProduct] = useState<unknown>(productDetails);
  if (productDetails !== syncedProduct) {
    setSyncedProduct(productDetails);
    if (Number(lengthOpt(pd?.variants)) > 0) {
      const inStockVariants = filterList(fieldsOf(productDetails).variants, isInStockVariant);

      // 2. fallback: variant
      const defaultVariant = inStockVariants.length > 0 ? inStockVariants[0] : itemAt(fieldsOf(productDetails).variants, 0);

      setSelectedVariant(defaultVariant);

      // image sync
      if (pd?.images) {
        const matchingImgIndex = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(fieldsOf(defaultVariant).attribute)?.id);
        if (matchingImgIndex !== -1) setActiveIndex(matchingImgIndex);
      }
    }
  }

  // Choosing an image of another colour selects that colour's variant
  // (adjusted during render when activeIndex changes, not in an effect).
  const [syncedActiveIndex, setSyncedActiveIndex] = useState(activeIndex);
  if (activeIndex !== syncedActiveIndex) {
    setSyncedActiveIndex(activeIndex);
    const activeImgColorId = rec(rec(itemOpt(pd?.images, activeIndex))?.attribute)?.id;
    const colorVariants = activeImgColorId && rec(sv?.attribute)?.id !== activeImgColorId
      ? filterOpt(pd?.variants, (v) => attrIdOf(v) === activeImgColorId)
      : null;

    if (colorVariants !== null && Number(lengthStrict(colorVariants)) > 0) {
      const inStock = findList(colorVariants, isInStockVariant);
      setSelectedVariant(inStock || itemAt(colorVariants, 0));
    }
  }

  // A different variant starts again from quantity 1
  const [syncedVariantId, setSyncedVariantId] = useState<unknown>(sv?.id);
  if (sv?.id !== syncedVariantId) {
    setSyncedVariantId(sv?.id);
    if (selectedVariant) setQuantity(1);
  }
}
