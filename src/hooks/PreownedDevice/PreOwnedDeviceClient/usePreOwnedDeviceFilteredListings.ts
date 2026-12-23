import { useMemo } from "react";
import { spreadList } from "@/lib/json";
import {
  filterByBattery, filterByCondition, filterByPrice, filterByStorage, sortListings,
} from "@/helpers/PreownedDevice/PreOwnedDeviceClient/preOwnedFilters";
import type { UsePreOwnedDeviceFilteredListingsParams } from "@/types/hooks/PreownedDevice/PreOwnedDeviceClient/usePreOwnedDeviceFilteredListings.types";

export function usePreOwnedDeviceFilteredListings({
  listings, selectedCondition, conditions, selectedStorage, storages, minPrice, maxPrice,
  batteryHealth, sortBy,
}: UsePreOwnedDeviceFilteredListingsParams) {
  // Client-side filtering
  const filteredListings = useMemo(() => {
    let filtered = spreadList(listings);

    if (selectedCondition) filtered = filterByCondition(filtered, selectedCondition, conditions);
    if (selectedStorage) filtered = filterByStorage(filtered, selectedStorage, storages);
    if (minPrice || maxPrice) filtered = filterByPrice(filtered, minPrice, maxPrice);
    if (batteryHealth) filtered = filterByBattery(filtered, batteryHealth);
    sortListings(filtered, sortBy);

    return filtered;
  }, [
    listings,
    selectedCondition,
    selectedStorage,
    minPrice,
    maxPrice,
    sortBy,
    batteryHealth,
    conditions,
    storages,
  ]);

  return { filteredListings };
}
