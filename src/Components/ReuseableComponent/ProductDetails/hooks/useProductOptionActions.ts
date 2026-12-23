import { findIndexList, fieldsOf, rec } from "@/lib/json";
import { attrIdOf } from "@/Components/ReuseableComponent/ProductDetails/productDetails.helpers";
import type { useVariantSelection } from "@/Components/ReuseableComponent/ProductDetails/hooks/useVariantSelection";
import type { JsonRecord } from "@/types/json";
import type { useProductPurchaseState } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductPurchaseState";

type UseProductOptionActionsParams = Pick<
  ReturnType<typeof useVariantSelection>,
  | "setSelectedVariant" | "setActiveIndex"
> & Pick<
  ReturnType<typeof useProductPurchaseState>,
  | "addToCompare" | "setCompareAdded" | "router"
> & {
  pd: JsonRecord | undefined;
  productDetails: unknown;
};

export function useProductOptionActions({
  setSelectedVariant, pd, productDetails, setActiveIndex, addToCompare, setCompareAdded,
  router,
}: UseProductOptionActionsParams) {
  const handleVariantClick = (variant: unknown) => {
    setSelectedVariant(variant);
    if (pd?.images) {
      const matchingImgIndex = findIndexList(fieldsOf(productDetails).images, (img) => attrIdOf(img) === rec(fieldsOf(variant).attribute)?.id);
      if (matchingImgIndex !== -1) setActiveIndex(matchingImgIndex);
    }
  };

  const handleAddToCompare = () => {
    addToCompare(productDetails);
    setCompareAdded(true);
    router.push("/compare");
    setTimeout(() => setCompareAdded(false), 2000);
  };

  return { handleAddToCompare, handleVariantClick };
}
