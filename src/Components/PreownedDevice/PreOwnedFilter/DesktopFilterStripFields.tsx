import { Field } from "@/Components/PreownedDevice/PreOwnedFilter/Field";
import { CustomSelect } from "@/Components/PreownedDevice/PreOwnedFilter/CustomSelect";
import {
  SORT_OPTIONS,
  BATTERY_HEALTH_OPTIONS,
} from "@/Components/PreownedDevice/PreOwnedFilter/preOwnedFilter.data";
import { StorageCombobox } from "@/Components/PreownedDevice/PreOwnedFilter/StorageCombobox";
import ApplyFields from "@/Components/PreownedDevice/PreOwnedFilter/ApplyFields";
import { X } from "lucide-react";
import type { usePreOwnedFilter } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilter";

interface DesktopFilterStripFieldsProps {
  preOwnedFilter: ReturnType<typeof usePreOwnedFilter>;
}

export default function DesktopFilterStripFields({ preOwnedFilter }: DesktopFilterStripFieldsProps) {
  const {
    sortBy, setSortBy, applyFilters, storage, setStorage, batteryHealth, setBatteryHealth,
    hasActiveFilters, clearFilters,
  } = preOwnedFilter;

  return (
    <div className="hidden lg:flex items-end gap-3 mb-6 flex-wrap">
      <Field label="Sort by">
        <div className="w-[160px]">
          <CustomSelect
            value={sortBy}
            options={SORT_OPTIONS}
            onChange={(val) => {
              setSortBy(val);
              applyFilters({ sort_by: val });
            }}
          />
        </div>
      </Field>

      <Field label="Storage">
        <div className="w-[140px]">
          <StorageCombobox
            value={storage}
            onChange={(val) => {
              setStorage(val);
              applyFilters({ storage: val });
            }}
          />
        </div>
      </Field>

      <Field label="Battery Health">
        <div className="w-[140px]">
          <CustomSelect
            value={batteryHealth}
            options={BATTERY_HEALTH_OPTIONS}
            onChange={(val) => {
              setBatteryHealth(val);
              applyFilters({ battery_health: val });
            }}
          />
        </div>
      </Field>

      <div className="h-5 w-px bg-gray-200 self-end mb-1" />

      <ApplyFields preOwnedFilter={preOwnedFilter} />

      {hasActiveFilters && (
        <>
          <div className="h-5 w-px bg-gray-200 self-end mb-1" />
          <button
            onClick={clearFilters}
            className="self-end h-[38px] flex items-center gap-1.5 text-[12px] text-secondary hover:text-teal-700 hover:bg-teal-50 px-3 rounded-lg transition-all"
          >
            <X size={12} strokeWidth={2.5} /> Clear all
          </button>
        </>
      )}
    </div>
  );
}
