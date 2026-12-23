import type { usePreOwnedDeviceRomOnlyStorages } from "@/Components/PreownedDevice/PreOwnedDeviceClient/hooks/usePreOwnedDeviceRomOnlyStorages";

export type UsePreOwnedDeviceFilteredListingsParams = Pick<ReturnType<typeof usePreOwnedDeviceRomOnlyStorages>, "sortBy"> & {
  listings: unknown;
  selectedCondition: string | null;
  conditions: unknown;
  selectedStorage: string | null;
  storages: unknown;
  minPrice: string | null;
  maxPrice: string | null;
  batteryHealth: string | null;
};
