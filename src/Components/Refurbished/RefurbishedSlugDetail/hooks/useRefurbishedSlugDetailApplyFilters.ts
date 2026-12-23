import type { RefurbishedFilterOverrides } from "@/types/props/product";
import type { useRefurbishedSlugDetailState } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetailState";

interface UseRefurbishedSlugDetailApplyFiltersParams {
  refurbishedSlugDetailState: ReturnType<typeof useRefurbishedSlugDetailState>;
  activeBrand: unknown;
}

export function useRefurbishedSlugDetailApplyFilters({ refurbishedSlugDetailState, activeBrand }: UseRefurbishedSlugDetailApplyFiltersParams) {
  const {
    searchParams, sortBy, stock, minPrice, maxPrice, router, pathname, setMinPrice,
    setMaxPrice,
  } = refurbishedSlugDetailState;

  const applyFilters = (overrides: RefurbishedFilterOverrides = {}) => {
    const params = new URLSearchParams(searchParams.toString());
    const merged = {
      sort_by: sortBy,
      stock,
      min_price: minPrice,
      max_price: maxPrice,
      ...overrides,
    };

    if (merged.sort_by) params.set("sort_by", merged.sort_by);
    else params.delete("sort_by");

    if (merged.stock) params.set("stock", merged.stock);
    else params.delete("stock");

    if (merged.min_price) params.set("min_price", merged.min_price);
    else params.delete("min_price");

    if (merged.max_price) params.set("max_price", merged.max_price);
    else params.delete("max_price");

    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const clearAllFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("sort_by");
    params.delete("stock");
    params.delete("min_price");
    params.delete("max_price");
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleBrandTabClick = (brandSlug: unknown) => {
    const params = new URLSearchParams(searchParams.toString());
    if (brandSlug && brandSlug !== "all") {
      params.set("brand", String(brandSlug));
    } else {
      params.delete("brand");
    }
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const hasActiveFilters =
    Boolean(sortBy) ||
    Boolean(stock) ||
    Boolean(minPrice) ||
    Boolean(maxPrice) ||
    Boolean(activeBrand);

  return { handleBrandTabClick, applyFilters, hasActiveFilters, clearAllFilters };
}
