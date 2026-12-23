import { useRefurbishedSlugDetailState } from "@/hooks/Refurbished/RefurbishedSlugDetail/useRefurbishedSlugDetailState";
import { useRefurbishedSlugDetailApplyFilters } from "@/hooks/Refurbished/RefurbishedSlugDetail/useRefurbishedSlugDetailApplyFilters";
import { useRefurbishedSlugDetailFilteredProducts } from "@/hooks/Refurbished/RefurbishedSlugDetail/useRefurbishedSlugDetailFilteredProducts";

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
