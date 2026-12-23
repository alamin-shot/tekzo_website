import { useProductComparisonHeroState } from "@/hooks/Comparison/ProductComparisonHero/useProductComparisonHeroState";
import { useProductComparisonHeroFetchProductDetails } from "@/hooks/Comparison/ProductComparisonHero/useProductComparisonHeroFetchProductDetails";
import { useProductComparisonHeroEffects } from "@/hooks/Comparison/ProductComparisonHero/useProductComparisonHeroEffects";
import { useCloseSearchOnOutsidePress } from "@/hooks/Comparison/ProductComparisonHero/useCloseSearchOnOutsidePress";

export function useProductComparisonHero() {
  const productComparisonHeroState = useProductComparisonHeroState();
  const {
    setSelectedProducts, setSearchQuery, setSearchError, setDetailsError, activeSlot,
    isModalOpen, searchQuery, clearBtnRef, modalRef, inputRef, selectedProducts,
    detailsLoading, detailsError, searchError, isLoading, searchResults, hasSearched,
  } = productComparisonHeroState;

  const { fetchProductDetails, closeSearch, openSearch } = useProductComparisonHeroFetchProductDetails({ productComparisonHeroState });

  const { handleSelectProduct } = useProductComparisonHeroEffects({ productComparisonHeroState, fetchProductDetails, closeSearch });

  useCloseSearchOnOutsidePress({ isModalOpen, clearBtnRef, modalRef, inputRef, closeSearch });

  return {
    selectedProducts, detailsLoading, detailsError, openSearch, setSelectedProducts,
    setDetailsError, isModalOpen, closeSearch, modalRef, activeSlot, inputRef, searchQuery,
    setSearchQuery, clearBtnRef, setSearchError, searchError, isLoading, searchResults,
    handleSelectProduct, hasSearched,
  };
}
