import type { AffiliatePromotedProduct } from "@/types/affiliate";
import { sameId, shortDate } from "@/helpers/context/affiliate/affiliate.helpers";
import { useCallback } from "react";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UsePromotedProductActionsParams = Pick<
  ReturnType<typeof useAffiliateData>,
  | "promotedProducts" | "setPromotedProducts"
> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function usePromotedProductActions({ promotedProducts, setPromotedProducts, showToast }: UsePromotedProductActionsParams) {
  const matchesPromo = (item: AffiliatePromotedProduct, key: string | number) =>
    sameId(item.id, key) || String(item.productId) === String(key) || sameId(item.productSlug, key);

  const toggleProductPromotionStatus = useCallback(
    (idOrSlug: string | number, desiredStatus?: string) => {
      const target = promotedProducts.find((p) => matchesPromo(p, idOrSlug));
      if (!target) return;
      const next = desiredStatus ?? (target.status === "Running" ? "Closed" : "Running");
      setPromotedProducts((prev) =>
        prev.map((p) =>
          p.id === target.id
            ? { ...p, status: next, closedDate: next === "Closed" ? p.closedDate || shortDate() : undefined }
            : p,
        ),
      );
      showToast(
        `Tracking for "${target.productName}" is now ${next === "Running" ? "ON (Running)" : "OFF (Closed)"}.`,
        "info",
        "Tracking Updated",
      );
    },
    [promotedProducts, setPromotedProducts, showToast],
  );

  const deletePromotedProduct = useCallback(
    (idOrSlug: string | number) => {
      setPromotedProducts((prev) => prev.filter((p) => !matchesPromo(p, idOrSlug)));
      showToast("Product removed from your promoted list.", "info", "Product Removed");
    },
    [setPromotedProducts, showToast],
  );

  const deleteMultiplePromotedProducts = useCallback(
    (keys: (string | number)[]) => {
      setPromotedProducts((prev) => prev.filter((p) => !keys.some((k) => matchesPromo(p, k))));
      showToast(`${keys.length} product(s) removed from your promoted list.`, "info", "Products Removed");
    },
    [setPromotedProducts, showToast],
  );

  const getPromotedProductById = useCallback(
    (idOrSlug: string | number | null | undefined) =>
      idOrSlug == null ? null : promotedProducts.find((p) => matchesPromo(p, idOrSlug)) || null,
    [promotedProducts],
  );

  return {
    toggleProductPromotionStatus, deletePromotedProduct, deleteMultiplePromotedProducts,
    getPromotedProductById,
  };
}
