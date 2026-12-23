import { useCallback } from "react";
import type { UsedFilterOverrides } from "@/types/props/product";
import { text } from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.helpers";
import type { usePreOwnedFilterEffects } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilterEffects";
import type { usePreOwnedFilterState } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilterState";

type UsePreOwnedFilterApplyFiltersParams = Pick<
  ReturnType<typeof usePreOwnedFilterState>,
  | "searchParams" | "pathname" | "startTransition" | "router"
> & {
  preOwnedFilterEffects: ReturnType<typeof usePreOwnedFilterEffects>;
};

export function usePreOwnedFilterApplyFilters({ preOwnedFilterEffects, searchParams, pathname, startTransition, router }: UsePreOwnedFilterApplyFiltersParams) {
  const {
    minPrice, maxPrice, sortBy, batteryHealth, storage, setMinPrice, setMaxPrice,
    setSortBy, setBatteryHealth, setStorage,
  } = preOwnedFilterEffects;

  const applyFilters = useCallback(
    (overrides: UsedFilterOverrides = {}) => {
      const merged: UsedFilterOverrides = {
        min_price: minPrice,
        max_price: maxPrice,
        sort_by: sortBy,
        battery_health: batteryHealth,
        storage,
        condition: searchParams.get("condition") || "",
        ...overrides,
      };
      const params = new URLSearchParams(window.location.search);

      if (merged.min_price) params.set("min_price", text(merged.min_price));
      else params.delete("min_price");

      if (merged.max_price) params.set("max_price", text(merged.max_price));
      else params.delete("max_price");

      if (merged.sort_by) params.set("sort_by", text(merged.sort_by));
      else params.delete("sort_by");

      if (merged.battery_health)
        params.set("battery_health", text(merged.battery_health));
      else params.delete("battery_health");

      if (merged.storage) params.set("storage", text(merged.storage));
      else params.delete("storage");

      if (merged.condition) params.set("condition", text(merged.condition));

      const newUrl = `${pathname}${params.toString() ? `?${params}` : ""}`;
      startTransition(() => {
        router.replace(newUrl, { scroll: false });
      });
    },
    [minPrice, maxPrice, sortBy, batteryHealth, storage, searchParams, pathname, startTransition, router],
  );

  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("");
    setBatteryHealth("");
    setStorage("");

    const params = new URLSearchParams(window.location.search);
    params.delete("min_price");
    params.delete("max_price");
    params.delete("sort_by");
    params.delete("battery_health");
    params.delete("storage");

    const newUrl = `${pathname}${params.toString() ? `?${params}` : ""}`;
    startTransition(() => {
      router.replace(newUrl, { scroll: false });
    });
  };

  const hasActiveFilters =
    Boolean(minPrice || maxPrice || sortBy || batteryHealth || storage);

  return { hasActiveFilters, applyFilters, clearFilters };
}
