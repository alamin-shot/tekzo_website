import { useCallback, useEffect } from "react";
import { isList, rec, errMessage } from "@/lib/json";
import type { useProductComparisonHeroState } from "@/hooks/Comparison/ProductComparisonHero/useProductComparisonHeroState";
import { fetchProductResponse } from "@/services/storefront/public.service";

interface UseProductComparisonHeroFetchProductDetailsParams {
  productComparisonHeroState: ReturnType<typeof useProductComparisonHeroState>;
}

export function useProductComparisonHeroFetchProductDetails({ productComparisonHeroState }: UseProductComparisonHeroFetchProductDetailsParams) {
  const {
    setSelectedProducts, setActiveSlot, setSearchQuery, setSearchResults, setHasSearched,
    setSearchError, setIsModalOpen, setDetailsError, setDetailsLoading,
  } = productComparisonHeroState;

  // Load products from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("compareProducts");
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (isList(parsed) && parsed.length === 2) {
          setSelectedProducts(parsed);
        }
      }
    } catch (err) {
      console.error("Failed to load compare products from localStorage:", err);
    }
  }, [setSelectedProducts]);

  const openSearch = (slot: number) => {
    setActiveSlot(slot);
    setSearchQuery("");
    setSearchResults([]);
    setHasSearched(false);
    setSearchError(null);
    setIsModalOpen(true);
  };

  // Stable identity: the outside-click effect depends on it.
  const closeSearch = useCallback(() => {
    setIsModalOpen(false);
    setSearchQuery("");
    setSearchError(null);
    setActiveSlot(0);
  }, [setIsModalOpen, setSearchQuery, setSearchError, setActiveSlot]);

  const fetchProductDetails = async (slug: unknown, slotIndex: number): Promise<unknown> => {
    if (!slug) return null;
    setDetailsError((prev) => {
      const n = [...prev];
      n[slotIndex] = null;
      return n;
    });
    setDetailsLoading((prev) => {
      const n = [...prev];
      n[slotIndex] = true;
      return n;
    });
    try {
      const response = await fetchProductResponse(String(slug), { cache: "no-store" });
      if (!response.ok) throw new Error(`Could not load product details. Please try again.`);
      const json: unknown = await response.json();
      return rec(json)?.data || json;
    } catch (error) {
      setDetailsError((prev) => {
        const n = [...prev];
        n[slotIndex] = errMessage(error);
        return n;
      });
      return null;
    } finally {
      setDetailsLoading((prev) => {
        const n = [...prev];
        n[slotIndex] = false;
        return n;
      });
    }
  };

  return { fetchProductDetails, closeSearch, openSearch };
}
