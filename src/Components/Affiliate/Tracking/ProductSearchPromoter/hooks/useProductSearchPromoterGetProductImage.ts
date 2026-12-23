import { useEffect, useMemo } from "react";
import { useProductSearch } from "@/hooks/useProductSearch";
import type { PromoterResult } from "@/types/props/affiliate";
import { fromSearchProduct, fromStoreProduct } from "@/lib/affiliate/searchResults";
import type { useProductSearchPromoterState } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterState";

interface UseProductSearchPromoterGetProductImageParams {
  productSearchPromoterState: ReturnType<typeof useProductSearchPromoterState>;
}

export function useProductSearchPromoterGetProductImage({ productSearchPromoterState }: UseProductSearchPromoterGetProductImageParams) {
  const { containerRef, setIsOpen, query, storeProducts, tracking } = productSearchPromoterState;

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [containerRef, setIsOpen]);

  // Live store search through our same-origin /api/search route. If the store
  // search is unavailable, fall back to the demo catalog so the tool still works.
  const search = useProductSearch(query);
  const trimmedQuery = query.trim();
  const isLoading = search.isLoading;
  const hasSearched = Boolean(trimmedQuery) && !search.isLoading;
  const results: PromoterResult[] = useMemo(() => {
    if (!trimmedQuery) return [];
    if (!search.error) return search.results.map(fromSearchProduct);
    const q = trimmedQuery.toLowerCase();
    return storeProducts
      .filter((p) => [p.name, p.slug, p.category, p.brand].some((v) => v.toLowerCase().includes(q)))
      .map(fromStoreProduct);
  }, [trimmedQuery, search.results, search.error, storeProducts]);

  // Safe image helper
  const getProductImage = (p: PromoterResult) => {
    if (p?.product_image && typeof p.product_image === "string") {
      return p.product_image;
    }
    if (p?.image && typeof p.image === "string") {
      return p.image;
    }
    if (p?.thumbnail && typeof p.thumbnail === "string") {
      return p.thumbnail;
    }
    return "/placeholder.jpg";
  };

  // Base URL & Master Affiliate Code
  const baseUrl = "https://www.tekzo.com.bd";
  const masterCode = tracking?.masterCode || "AFF-K8X29";

  return { baseUrl, masterCode, getProductImage, results, isLoading, hasSearched };
}
