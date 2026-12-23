import { useMemo } from "react";
import {
  filterOpt,
  isInStockVariant,
  sortVariantsByStorage,
} from "@/helpers/ReuseableComponent/ProductDetails/productDetails.helpers";
import type { JsonRecord } from "@/types/json";
import type { useProductPurchaseState } from "@/hooks/ReuseableComponent/ProductDetails/useProductPurchaseState";

type UseProductQuantityParams = Pick<
  ReturnType<typeof useProductPurchaseState>,
  | "quantity" | "setQuantity"
> & {
  pd: JsonRecord | undefined;
};

export function useProductQuantity({ pd, quantity, setQuantity }: UseProductQuantityParams) {
  const availableVariants = useMemo(() => {
    const variants = filterOpt(pd?.variants, isInStockVariant) || [];
    return sortVariantsByStorage(variants);
  }, [pd?.variants]);

  const handleDecrement = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  return { availableVariants, handleIncrement, handleDecrement };
}
