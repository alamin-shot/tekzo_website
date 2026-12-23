import { useProductComparisonHeroState } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHeroState";
import { useProductComparisonHeroFetchProductDetails } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHeroFetchProductDetails";
import { useProductComparisonHeroEffects } from "@/Components/Comparison/ProductComparisonHero/hooks/useProductComparisonHeroEffects";
import { useCloseSearchOnOutsidePress } from "@/Components/Comparison/ProductComparisonHero/hooks/useCloseSearchOnOutsidePress";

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
