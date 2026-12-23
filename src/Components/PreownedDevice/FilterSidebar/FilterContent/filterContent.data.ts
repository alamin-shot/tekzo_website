import type { useMobileFilterSidebar } from "@/Components/PreownedDevice/FilterSidebar/hooks/useMobileFilterSidebar";
import type { UsedFilterValues } from "@/types/props/product";

export interface FilterContentProps {
  mobileFilterSidebar: ReturnType<typeof useMobileFilterSidebar>;
  conditions: unknown;
  filters: UsedFilterValues;
  onFilterChange: (key: string, value: string) => void;
  storages: unknown;
  storageSearchTerm: string;
  onStorageSearchChange: (value: string) => void;
  activeFilterCount: number;
  onResetFilters: () => void;
  onClose: (() => void) & (() => void);
}
