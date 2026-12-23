import { usePreOwnedDeviceRomOnlyStorages } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDeviceRomOnlyStorages";
import { usePreOwnedDeviceFilteredListings } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDeviceFilteredListings";
import { usePreOwnedDeviceAvailableConditions } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDeviceAvailableConditions";

interface UsePreOwnedDeviceParams {
  storages: unknown;
  listings: unknown;
  conditions: unknown;
}

export function usePreOwnedDevice({ storages, listings, conditions }: UsePreOwnedDeviceParams) {
  const preOwnedDeviceRomOnlyStorages = usePreOwnedDeviceRomOnlyStorages({ storages });
  const {
    selectedCondition, selectedStorage, minPrice, maxPrice, batteryHealth, sortBy,
    setShowConditionModal, setShowSpecsModal, setShowPerksModal, setShowFAQModal,
    setShowDeliveryModal, showSpecsModal, showPerksModal, showFAQModal, showDeliveryModal,
    showConditionModal,
  } = preOwnedDeviceRomOnlyStorages;

  const { filteredListings } = usePreOwnedDeviceFilteredListings({
    listings, selectedCondition, conditions, selectedStorage, storages, minPrice, maxPrice,
    batteryHealth, sortBy,
  });

  const { product, keyFeatures, hasAnyFilter, availableConditions, handleConditionFilter } = usePreOwnedDeviceAvailableConditions({ preOwnedDeviceRomOnlyStorages, listings, conditions });

  return {
    product, keyFeatures, setShowConditionModal, setShowSpecsModal, setShowPerksModal,
    setShowFAQModal, setShowDeliveryModal, filteredListings, hasAnyFilter,
    availableConditions, handleConditionFilter, selectedCondition, minPrice, maxPrice,
    sortBy, batteryHealth, selectedStorage, showSpecsModal, showPerksModal, showFAQModal,
    showDeliveryModal, showConditionModal,
  };
}
