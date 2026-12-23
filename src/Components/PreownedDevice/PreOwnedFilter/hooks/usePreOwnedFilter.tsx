import { usePreOwnedFilterState } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilterState";
import { usePreOwnedFilterEffects } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilterEffects";
import { usePreOwnedFilterApplyFilters } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilterApplyFilters";
import type { UsedFilterOverrides } from "@/types/props/product";

interface UsePreOwnedFilterParams {
  currentFilters: UsedFilterOverrides;
}

export function usePreOwnedFilter({ currentFilters }: UsePreOwnedFilterParams) {
  const { isPending, searchParams, pathname, startTransition, router } = usePreOwnedFilterState();
  const preOwnedFilterEffects = usePreOwnedFilterEffects({ isPending, currentFilters, searchParams });
  const {
    minPrice, maxPrice, sortBy, batteryHealth, storage, setMinPrice, setMaxPrice,
    setSortBy, setBatteryHealth, setStorage, setSidebarOpen, sidebarOpen,
  } = preOwnedFilterEffects;

  const { hasActiveFilters, applyFilters, clearFilters } = usePreOwnedFilterApplyFilters({ preOwnedFilterEffects, searchParams, pathname, startTransition, router });

  const activePill =
    hasActiveFilters ? (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-teal-50 text-secondary border border-teal-400 rounded-full px-2 py-0.5">
        <span className="w-1.5 h-1.5 rounded-full bg-secondary inline-block" />
        Active
      </span>
    ) : null;

  return {
    sortBy, setSortBy, applyFilters, storage, setStorage, batteryHealth, setBatteryHealth,
    minPrice, setMinPrice, maxPrice, setMaxPrice, hasActiveFilters, clearFilters,
    setSidebarOpen, sidebarOpen, activePill,
  };
}
