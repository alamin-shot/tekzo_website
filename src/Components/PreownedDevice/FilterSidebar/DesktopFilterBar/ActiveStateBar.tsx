import { FilterChip } from "@/Components/PreownedDevice/FilterSidebar/FilterChip";
import { nameById } from "@/Components/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import { RotateCcw } from "lucide-react";
import type { UsedFilterValues } from "@/types/props/product";

interface ActiveStateBarProps {
  activeFilterCount: number;
  filters: UsedFilterValues;
  conditions: unknown;
  onFilterChange: (key: string, value: string) => void;
  storages: unknown;
  onResetFilters: () => void;
}

export default function ActiveStateBar({
  activeFilterCount,
  filters,
  conditions,
  onFilterChange,
  storages,
  onResetFilters,
}: ActiveStateBarProps) {
  return (
    <div className="px-4 py-2.5 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between min-h-[48px]">
      {activeFilterCount > 0 ? (
        <>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-600 uppercase tracking-tight mr-1">
              Active:
            </span>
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
          <button
            onClick={onResetFilters}
            className="text-[11px] text-gray-600 hover:text-red-500 transition-colors flex items-center gap-1.5 cursor-pointer group"
          >
            <RotateCcw
              size={12}
              className="group-hover:-rotate-45 transition-transform duration-300"
            />
            Reset all filters
          </button>
        </>
      ) : (
        <p className="text-[11px] text-gray-400 italic">
          No filters applied — showing all available inventory
        </p>
      )}
    </div>
  );
}
