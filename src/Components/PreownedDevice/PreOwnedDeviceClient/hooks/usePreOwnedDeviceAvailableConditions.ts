import { useMemo } from "react";
import { filterList, fieldsOf, findList, rec, itemAt } from "@/lib/json";
import {
  attrByName,
  includesAny,
} from "@/Components/PreownedDevice/PreOwnedDeviceClient/preOwnedDeviceClient.helpers";
import type { usePreOwnedDeviceRomOnlyStorages } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDeviceRomOnlyStorages";

interface UsePreOwnedDeviceAvailableConditionsParams {
  preOwnedDeviceRomOnlyStorages: ReturnType<typeof usePreOwnedDeviceRomOnlyStorages>;
  listings: unknown;
  conditions: unknown;
}

export function usePreOwnedDeviceAvailableConditions({ preOwnedDeviceRomOnlyStorages, listings, conditions }: UsePreOwnedDeviceAvailableConditionsParams) {
  const {
    selectedCondition, pathname, startTransition, router, selectedStorage, minPrice,
    maxPrice, sortBy, batteryHealth,
  } = preOwnedDeviceRomOnlyStorages;

  const availableConditions = useMemo(() => {
    const inStockListings = filterList(listings,
      (listing) => fieldsOf(listing).is_stock === 1 || fieldsOf(listing).is_stock === true,
    );
    const conditionIds = new Set<unknown>();

    inStockListings.forEach((listing) => {
      if (fieldsOf(listing).condition_id) {
        conditionIds.add(fieldsOf(listing).condition_id);
      }
      const conditionAttr = attrByName(listing, "Condition");
      if (conditionAttr) {
        const matchingCondition = findList(conditions, (c) =>
          includesAny(fieldsOf(conditionAttr).value, fieldsOf(c).name),
        );
        if (matchingCondition) {
          conditionIds.add(fieldsOf(matchingCondition).id);
        }
      }
    });

    return filterList(conditions, (c) => conditionIds.has(fieldsOf(c).id));
  }, [listings, conditions]);

  const handleConditionFilter = (conditionId: string | null) => {
    const params = new URLSearchParams(window.location.search);

    if (conditionId && conditionId !== selectedCondition) {
      params.set("condition", conditionId);
    } else {
      params.delete("condition");
    }

    const newUrl = `${pathname}${params.toString() ? `?${params}` : ""}`;
    startTransition(() => {
      router.replace(newUrl, { scroll: false });
    });
  };

  const hasAnyFilter =
    selectedCondition ||
    selectedStorage ||
    minPrice ||
    maxPrice ||
    sortBy ||
    batteryHealth;

  // `listings[0]` (throws for a missing list, as before)
  const product = rec(itemAt(listings, 0));

  const keyFeatures = [
    { icon: "📱", label: "Authentic Devices", desc: "100% genuine products" },
    { icon: "🛡️", label: "Quality Assured", desc: "Rigorous testing process" },
    { icon: "🔋", label: "Battery Health", desc: "Minimum 80% capacity" },
    { icon: "📦", label: "Secure Packaging", desc: "Protected delivery" },
  ];

  return { product, keyFeatures, hasAnyFilter, availableConditions, handleConditionFilter };
}
