"use client";

import { Filter, X } from "lucide-react";
import type { UsedMobileFilterSidebarProps } from "@/types/props/product";
import { useMobileFilterSidebar } from "@/Components/PreownedDevice/FilterSidebar/hooks/useMobileFilterSidebar";
import FilterContent from "@/Components/PreownedDevice/FilterSidebar/FilterContent";
export { DesktopFilterBar } from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar";

// --- Mobile Filter Sidebar ---

export function MobileFilterSidebar({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  activeFilterCount,
  onResetFilters,
  conditions = [],
  storages = [],
  storageSearchTerm = "",
  onStorageSearchChange = () => {},
}: UsedMobileFilterSidebarProps) {
  const mobileFilterSidebar = useMobileFilterSidebar({ storages, storageSearchTerm, isOpen, onClose });
  const { sidebarRef } = mobileFilterSidebar;

  return (
    <div
      className={`fixed inset-0 z-5000 lg:hidden transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <div
        ref={sidebarRef}
        className={`absolute right-0 top-0 h-full w-full bg-white shadow-2xl transition-transform duration-300 ease-out transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-5 border-b border-gray-50">
            <div className="flex items-center gap-2.5">
              <Filter size={18} className="text-secondary" />
              <span className="text-sm font-semibold text-gray-900">
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-secondary text-white text-[10px] rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-600 hover:text-gray-900"
            >
              <X size={20} />
            </button>
          </div>

          {/* Filter Content */}
          <FilterContent
            mobileFilterSidebar={mobileFilterSidebar}
            conditions={conditions}
            filters={filters}
            onFilterChange={onFilterChange}
            storages={storages}
            storageSearchTerm={storageSearchTerm}
            onStorageSearchChange={onStorageSearchChange}
            activeFilterCount={activeFilterCount}
            onResetFilters={onResetFilters}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}

