import { rec, isList, errMessage } from "@/lib/json";
import { useEffect } from "react";
import type { useProductComparisonHeroState } from "@/hooks/Comparison/ProductComparisonHero/useProductComparisonHeroState";
import type { useProductComparisonHeroFetchProductDetails } from "@/hooks/Comparison/ProductComparisonHero/useProductComparisonHeroFetchProductDetails";
import { fetchSearchProductsResponse } from "@/services/storefront/public.service";

type UseProductComparisonHeroEffectsParams = Pick<
  ReturnType<typeof useProductComparisonHeroFetchProductDetails>,
  | "fetchProductDetails" | "closeSearch"
> & {
  productComparisonHeroState: ReturnType<typeof useProductComparisonHeroState>;
};

export function useProductComparisonHeroEffects({ productComparisonHeroState, fetchProductDetails, closeSearch }: UseProductComparisonHeroEffectsParams) {
  const {
    activeSlot, setSelectedProducts, isModalOpen, searchQuery, setSearchResults,
    setSearchError, setIsLoading, setHasSearched,
  } = productComparisonHeroState;

  const handleSelectProduct = async (product: unknown) => {
    const slotIndex = activeSlot - 1;
    const slug = rec(product)?.slug;
    if (!slug) return;

    const productDetails = await fetchProductDetails(slug, slotIndex);
    if (productDetails) {
      setSelectedProducts((prev) => {
        const next = [...prev];
        next[slotIndex] = productDetails;
        // Save to localStorage
        try {
          localStorage.setItem("compareProducts", JSON.stringify(next));
        } catch (err) {
          console.error("Failed to save compare products to localStorage:", err);
        }
        return next;
      });
      closeSearch();
    }
  };

  // Search with error handling — mirrors Banner.jsx pattern
  useEffect(() => {
    if (!isModalOpen) return;
    const trimmed = searchQuery.trim();

    if (!trimmed) {
      setSearchResults([]);
      setSearchError(null);
      setIsLoading(false);
      return;
    }

    setHasSearched(true);
    setSearchError(null);

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetchSearchProductsResponse(trimmed, { cache: "no-store" });
        if (!res.ok) throw new Error("Network error. Please check your connection and try again.");
        const data: unknown = await res.json();
        setSearchResults(rec(data)?.data || rec(data)?.products || (isList(data) ? data : []));
        setSearchError(null);
      } catch (err) {
        console.error("Compare page search error:", err);
        setSearchResults([]);
        setSearchError(errMessage(err) || "Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery, isModalOpen, setHasSearched, setSearchError, setSearchResults, setIsLoading]);

  return { handleSelectProduct };
}
