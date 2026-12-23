import { useRefurbishedSlugDetailState } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetailState";
import { useRefurbishedSlugDetailApplyFilters } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetailApplyFilters";
import { useRefurbishedSlugDetailFilteredProducts } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetailFilteredProducts";

interface UseRefurbishedSlugDetailParams {
  activeBrand: unknown;
  products: unknown;
}

export function useRefurbishedSlugDetail({ activeBrand, products }: UseRefurbishedSlugDetailParams) {
  const refurbishedSlugDetailState = useRefurbishedSlugDetailState();
  const { sortBy, stock, minPrice, maxPrice, setMinPrice, setMaxPrice } = refurbishedSlugDetailState;

  const { handleBrandTabClick, applyFilters, hasActiveFilters, clearAllFilters } = useRefurbishedSlugDetailApplyFilters({ refurbishedSlugDetailState, activeBrand });

  const { filteredProducts } = useRefurbishedSlugDetailFilteredProducts({ products, activeBrand, stock, minPrice, maxPrice, sortBy });

  return {
    handleBrandTabClick, sortBy, applyFilters, stock, minPrice, setMinPrice, maxPrice,
    setMaxPrice, hasActiveFilters, clearAllFilters, filteredProducts,
  };
}
