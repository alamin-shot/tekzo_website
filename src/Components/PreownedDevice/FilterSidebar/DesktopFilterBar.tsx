import type { UsedFilterSidebarProps } from "@/types/props/product";
import {
  hasItems
} from "@/Components/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import { Filter } from "lucide-react";
import { useDesktopFilterBar } from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar/hooks/useDesktopFilterBar";
import ActiveStateBar from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar/ActiveStateBar";
import ConditionFilterItem from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar/ConditionFilterItem";
import StorageFilterSection from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar/StorageFilterSection";

// --- Desktop Filter Bar ---

export function DesktopFilterBar({
  filters,
  onFilterChange,
  activeFilterCount,
  onResetFilters,
  conditions = [],
  storages = [],
  storageSearchTerm = "",
  onStorageSearchChange = () => {},
}: UsedFilterSidebarProps) {
  const desktopFilterBar = useDesktopFilterBar({ storages, storageSearchTerm });
  const { conditionDropdownRef, setShowConditionDropdown, showConditionDropdown } = desktopFilterBar;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm mb-6 ">
      <div className="p-4 flex items-center gap-6">
        {/* Main Label */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Filter size={15} className="text-secondary" strokeWidth={2.5} />
          <span className="text-[11px] text-gray-600 uppercase tracking-[0.15em] select-none">
            Filter By
            {activeFilterCount > 0 && (
              <span className="ml-2 font-bold text-secondary">
                ({activeFilterCount})
              </span>
            )}
          </span>
        </div>

        {/* VR Bar */}
        <div className="w-px h-6 bg-gray-100" />

        {/* Condition Filter - Dynamic from API (No Search) */}
        {hasItems(conditions) && (
          <ConditionFilterItem
            conditionDropdownRef={conditionDropdownRef}
            setShowConditionDropdown={setShowConditionDropdown}
            showConditionDropdown={showConditionDropdown}
            filters={filters}
            conditions={conditions}
            onFilterChange={onFilterChange}
          />
        )}

        {/* Storage Filter - Dynamic from API with Search Dropdown */}
        {hasItems(storages) && (
          <StorageFilterSection
            desktopFilterBar={desktopFilterBar}
            filters={filters}
            storages={storages}
            storageSearchTerm={storageSearchTerm}
            onStorageSearchChange={onStorageSearchChange}
            onFilterChange={onFilterChange}
          />
        )}
      </div>

      {/* Active State Bar */}
      <ActiveStateBar
        activeFilterCount={activeFilterCount}
        filters={filters}
        conditions={conditions}
        onFilterChange={onFilterChange}
        storages={storages}
        onResetFilters={onResetFilters}
      />
    </div>
  );
}
