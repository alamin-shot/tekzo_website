import { SlidersHorizontal, X } from "lucide-react";
import StorageBatteryHealthFields from "@/Components/PreownedDevice/PreOwnedFilter/StorageBatteryHealthFields";
import type { usePreOwnedFilter } from "@/Components/PreownedDevice/PreOwnedFilter/hooks/usePreOwnedFilter";

interface FiltersStorageBatteryFieldsProps {
  preOwnedFilter: ReturnType<typeof usePreOwnedFilter>;
}

export default function FiltersStorageBatteryFields({ preOwnedFilter }: FiltersStorageBatteryFieldsProps) {
  const {
    sidebarOpen, activePill, setSidebarOpen, applyFilters, hasActiveFilters, clearFilters,
  } = preOwnedFilter;

  return (
    <div
      className={`lg:hidden fixed top-0 right-0 bottom-0 z-9001 w-[300px] bg-white flex flex-col
        transition-transform duration-300 ease-in-out border-l border-gray-100
        ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-gray-500" />
          <span className="text-[15px] font-semibold text-gray-900">
            Filters
          </span>
          {activePill}
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <X size={14} className="text-gray-600" strokeWidth={2.5} />
        </button>
      </div>

      <StorageBatteryHealthFields preOwnedFilter={preOwnedFilter} />

      <div className="px-5 py-4 border-t border-gray-100 space-y-2">
        <button
          onClick={() => {
            applyFilters();
            setSidebarOpen(false);
          }}
          className="w-full h-[44px] bg-secondary hover:bg-secondary/90 text-white text-sm font-medium rounded-xl transition-colors"
        >
          Apply filters
        </button>
        {hasActiveFilters && (
          <button
            onClick={() => {
              clearFilters();
              setSidebarOpen(false);
            }}
            className="w-full h-[38px] bg-gray-50 hover:bg-gray-100 text-gray-600 text-sm rounded-xl border border-gray-200 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}
