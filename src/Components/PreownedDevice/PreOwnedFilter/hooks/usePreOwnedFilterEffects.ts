import { useState } from "react";
import type { usePreOwnedFilterState } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilterState";
import type { UsedFilterOverrides } from "@/types/props/product";

type UsePreOwnedFilterEffectsParams = Pick<
  ReturnType<typeof usePreOwnedFilterState>,
  | "isPending" | "searchParams"
> & {
  currentFilters: UsedFilterOverrides;
};

export function usePreOwnedFilterEffects({ isPending, currentFilters, searchParams }: UsePreOwnedFilterEffectsParams) {
  void isPending; // Used for transition state (optional loading indicator)

  const [minPrice, setMinPrice] = useState<unknown>(currentFilters.min_price || "");
  const [maxPrice, setMaxPrice] = useState<unknown>(currentFilters.max_price || "");
  const [sortBy, setSortBy] = useState<unknown>(currentFilters.sort_by || "");
  const [batteryHealth, setBatteryHealth] = useState<unknown>(
    currentFilters.battery_health || "",
  );
  const [storage, setStorage] = useState<unknown>(currentFilters.storage || "");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Follow the URL (back/forward, shared links): adjust state during render
  // when the query string changes, instead of in an effect.
  const paramsKey = searchParams.toString();
  const [syncedParamsKey, setSyncedParamsKey] = useState<string | null>(null);
  if (paramsKey !== syncedParamsKey) {
    setSyncedParamsKey(paramsKey);
    setMinPrice(searchParams.get("min_price") || "");
    setMaxPrice(searchParams.get("max_price") || "");
    setSortBy(searchParams.get("sort_by") || "");
    setBatteryHealth(searchParams.get("battery_health") || "");
    setStorage(searchParams.get("storage") || "");
  }

  return {
    minPrice, maxPrice, sortBy, batteryHealth, storage, setMinPrice, setMaxPrice,
    setSortBy, setBatteryHealth, setStorage, setSidebarOpen, sidebarOpen,
  };
}
