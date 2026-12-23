import { attrByName, includesAny } from "@/Components/PreownedDevice/PreOwnedDeviceClient/preOwnedDeviceClient.helpers";
import { fieldsOf, findList, rec, requireString } from "@/lib/json";

/** Matches the condition id, or the condition name inside the attribute text. */
export function filterByCondition(list: unknown[], selectedCondition: string, conditions: unknown): unknown[] {
  const conditionId = parseInt(selectedCondition);
  return list.filter((listing) => {
    if (fieldsOf(listing).condition_id === conditionId) return true;
    const conditionAttr = attrByName(listing, "Condition");
    if (conditionAttr) {
      const condition = rec(findList(conditions, (c) => fieldsOf(c).id === conditionId));
      return includesAny(fieldsOf(conditionAttr).value, condition?.name);
    }
    return false;
  });
}

/** Compares capacities in GB (TB values are converted). */
export function filterByStorage(list: unknown[], selectedStorage: string, storages: unknown): unknown[] {
  const storageGB = parseInt(selectedStorage);
  return list.filter((listing) => {
    const storageAttr = attrByName(listing, "Storage");
    if (storageAttr) {
      const match = requireString(fieldsOf(storageAttr).value).match(/(\d+)\s*(GB|TB)/i);
      if (match) {
        let deviceStorageGB = parseInt(match[1]);
        if (match[2].toUpperCase() === "TB") {
          deviceStorageGB *= 1024;
        }
        return deviceStorageGB === storageGB;
      }
    }
    if (fieldsOf(listing).storage_id) {
      const storage = findList(storages, (s) => fieldsOf(s).id === fieldsOf(listing).storage_id);
      if (storage) {
        const match = requireString(fieldsOf(storage).name).match(/(\d+)\s*(GB|TB)/i);
        if (match) {
          let deviceStorageGB = parseInt(match[1]);
          if (match[2].toUpperCase() === "TB") {
            deviceStorageGB *= 1024;
          }
          return deviceStorageGB === storageGB;
        }
      }
    }
    return false;
  });
}

/** Keeps listings inside the price range. */
export function filterByPrice(list: unknown[], minPrice: string | null, maxPrice: string | null): unknown[] {
  const min = minPrice ? parseFloat(minPrice) : 0;
  const max = maxPrice ? parseFloat(maxPrice) : Infinity;
  return list.filter((listing) => {
    const price = Number(fieldsOf(listing).final_price ?? fieldsOf(listing).regular_price) || 0;
    return price >= min && price <= max;
  });
}

/** "0-80" means strictly below 80; other ranges are inclusive. */
export function filterByBattery(list: unknown[], batteryHealth: string): unknown[] {
  if (batteryHealth === "0-80") {
    return list.filter((listing) => {
      const battery = Number(fieldsOf(listing).battery_health || 0);
      return battery < 80;
    });
  } else {
    const [minBattery, maxBattery] = batteryHealth.split("-").map(Number);
    return list.filter((listing) => {
      const battery = Number(fieldsOf(listing).battery_health || 0);
      return battery >= minBattery && battery <= maxBattery;
    });
  }
}

/** Sorts in place (the list is already a copy). */
export function sortListings(list: unknown[], sortBy: string | null): void {
  if (sortBy === "price_asc") {
    list.sort(
      (a, b) =>
        (Number(fieldsOf(a).final_price ?? fieldsOf(a).regular_price) || 0) -
        (Number(fieldsOf(b).final_price ?? fieldsOf(b).regular_price) || 0),
    );
  } else if (sortBy === "price_desc") {
    list.sort(
      (a, b) =>
        (Number(fieldsOf(b).final_price ?? fieldsOf(b).regular_price) || 0) -
        (Number(fieldsOf(a).final_price ?? fieldsOf(a).regular_price) || 0),
    );
  } else if (sortBy === "newest") {
    list.sort((a, b) => Number(fieldsOf(b).id) - Number(fieldsOf(a).id));
  }
}
