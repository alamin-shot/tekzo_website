/** TechnicalSpecsContent: the raw used-device payload. */
export type TechnicalSpecsContentProps = {
  product?: unknown;
};

/** PreownedDevice/DeviceCard: a raw used-device listing. */
export type DeviceCardProps = {
  listing?: unknown;
  from?: string;
  className?: string;
  /** Marks the card as sold instead of offering to buy it. */
  isSold?: boolean;
};

/** PreownedDevice/DeviceSidebar (quick view of a listing). */
export type DeviceSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  listing?: unknown;
  setIsSidebarOpen?: (open: boolean) => void;
};

/** Used-device filter values kept in the URL (`condition`, `storage`, ...). */
export type UsedFilterValues = Record<string, string>;

/** PreownedDevice/FilterSidebar (no importers): mobile sidebar + desktop bar. */
export type UsedFilterSidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
  filters: UsedFilterValues;
  onFilterChange: (key: string, value: string) => void;
  activeFilterCount: number;
  onResetFilters: () => void;
  conditions?: unknown;
  storages?: unknown;
  storageSearchTerm?: string;
  onStorageSearchChange?: (value: string) => void;
};

/** The mobile variant always receives isOpen / onClose. */
export type UsedMobileFilterSidebarProps = UsedFilterSidebarProps & {
  isOpen: boolean;
  onClose: () => void;
};

/** PreOwnedFilter / UsedDeviceFilter values (raw; pages may pass any search-param value). */
export type UsedFilterOverrides = {
  min_price?: unknown;
  max_price?: unknown;
  sort_by?: unknown;
  battery_health?: unknown;
  storage?: unknown;
  condition?: unknown;
  stock?: unknown;
  brand?: unknown;
  category?: unknown;
  search?: unknown;
};

export type UsedFilterProps = {
  currentFilters?: UsedFilterOverrides;
};

/** PreOwnedFilter storage dropdown (fixed options). */
export type StorageComboboxProps = {
  value: unknown;
  onChange: (value: string) => void;
};
