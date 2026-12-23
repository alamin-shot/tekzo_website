import type { useMobileFilterSidebar } from "@/hooks/PreownedDevice/FilterSidebar/useMobileFilterSidebar";
import type { UsedFilterValues } from "@/types/props/product";

export interface StorageFilterSectionProps {
  mobileFilterSidebar: ReturnType<typeof useMobileFilterSidebar>;
  filters: UsedFilterValues;
  storages: unknown;
  storageSearchTerm: string;
  onStorageSearchChange: (value: string) => void;
  onFilterChange: (key: string, value: string) => void;
}
