import {
  hasItems,
  nameById,
} from "@/helpers/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import ConditionFilterSection from "@/Components/PreownedDevice/FilterSidebar/ConditionFilterSection";
import StorageFilterSection from "@/Components/PreownedDevice/FilterSidebar/StorageFilterSection";
import { FilterChip } from "@/Components/PreownedDevice/FilterSidebar/FilterChip";
import type { FilterContentProps } from "@/types/components/PreownedDevice/FilterSidebar/FilterContent/filterContent.types";

export default function FilterContent({
  mobileFilterSidebar,
  conditions,
  filters,
  onFilterChange,
  storages,
  storageSearchTerm,
  onStorageSearchChange,
  activeFilterCount,
  onResetFilters,
  onClose,
}: FilterContentProps) {
  const {
    conditionDropdownRef, setShowConditionDropdown, showConditionDropdown,
  } = mobileFilterSidebar;

  return (
    <div className="p-4 space-y-8 ">
      {/* Condition Filter - Dynamic from API (No Search) */}
      {hasItems(conditions) && (
        <ConditionFilterSection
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
          mobileFilterSidebar={mobileFilterSidebar}
          filters={filters}
          storages={storages}
          storageSearchTerm={storageSearchTerm}
          onStorageSearchChange={onStorageSearchChange}
          onFilterChange={onFilterChange}
        />
      )}
      {/* --- Added Active Filters Section --- */}
      {activeFilterCount > 0 && (
        <div className="pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] text-gray-600 uppercase font-bold tracking-wider">
              Active Filters
            </span>
            <button
              onClick={onResetFilters}
              className="text-[11px] text-secondary font-bold"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.condition && (
              <FilterChip
                label={
                  nameById(conditions, filters.condition) || filters.condition
                }
                onRemove={() => onFilterChange("condition", "")}
              />
            )}
            {filters.storage && (
              <FilterChip
                label={
                  nameById(storages, filters.storage) || filters.storage
                }
                onRemove={() => onFilterChange("storage", "")}
              />
            )}
          </div>
        </div>
      )}

      <div className="text-right">
        <button
          onClick={onClose}
          className="bg-secondary text-white py-2 px-4 text-sm rounded-md "
        >
          See Result
        </button>
      </div>
    </div>
  );
}
