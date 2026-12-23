import { nodeOf, idKey } from "@/lib/render";
import { nameById } from "@/Components/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import { fieldsOf } from "@/lib/json";
import type { useDesktopFilterBar } from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar/hooks/useDesktopFilterBar";
import type { UsedFilterValues } from "@/types/props/product";

interface StorageFilterSectionProps {
  desktopFilterBar: ReturnType<typeof useDesktopFilterBar>;
  filters: UsedFilterValues;
  storages: unknown;
  storageSearchTerm: string;
  onStorageSearchChange: (value: string) => void;
  onFilterChange: (key: string, value: string) => void;
}

export default function StorageFilterSection({
  desktopFilterBar,
  filters,
  storages,
  storageSearchTerm,
  onStorageSearchChange,
  onFilterChange,
}: StorageFilterSectionProps) {
  const {
    storageDropdownRef, setShowStorageDropdown, showStorageDropdown, filteredStorages,
    sortedStorages,
  } = desktopFilterBar;

  return (
    <div className="flex items-center gap-4">
      <label className="text-[12px] text-gray-600 shrink-0">
        Storage:
      </label>
      <div ref={storageDropdownRef} className="relative">
        {/* Dropdown Button */}
        <button
          onClick={() => setShowStorageDropdown(!showStorageDropdown)}
          className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium text-gray-700 bg-white border border-gray-200 flex items-center gap-2 hover:border-gray-300 transition-colors focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
        >
          <span>
            {filters.storage
              ? nodeOf(nameById(storages, filters.storage) || "Select")
              : "Select Storage"}
          </span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={`transition-transform ${showStorageDropdown ? "rotate-180" : ""}`}
          >
            <path d="M2 4l4 4 4-4" />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {showStorageDropdown && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[200px]">
            <input
              type="text"
              placeholder="Search storage..."
              value={storageSearchTerm}
              onChange={(e) => onStorageSearchChange(e.target.value)}
              className="w-full px-3 py-2 border-b border-gray-100 text-[12px] focus:outline-none focus:ring-0"
              autoFocus
            />
            <div className="max-h-40 overflow-y-auto">
              {filteredStorages.length > 0 ? (
                sortedStorages.map((storage) => (
                  <button
                    key={idKey(storage)}
                    onClick={() => {
                      onFilterChange("storage", String(fieldsOf(storage).id));
                      setShowStorageDropdown(false);
                      onStorageSearchChange("");
                    }}
                    className={`w-full px-3 py-2 text-left text-[12px] font-medium transition-colors ${
                            filters.storage === String(fieldsOf(storage).id)
                              ? "bg-secondary/10 text-secondary border-l-2 border-secondary"
                              : "text-gray-700 hover:bg-gray-50 border-l-2 border-transparent"
                          }`}
                  >
                    {nodeOf(fieldsOf(storage).name)}
                  </button>
                ))
              ) : (
                <div className="px-3 py-2 text-center text-[12px] text-gray-600">
                  No storages found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
