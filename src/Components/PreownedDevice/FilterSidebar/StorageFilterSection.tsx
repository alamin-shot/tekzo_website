import { nodeOf, idKey } from "@/lib/render";
import { nameById } from "@/helpers/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import { fieldsOf } from "@/lib/json";
import type { StorageFilterSectionProps } from "@/types/components/PreownedDevice/FilterSidebar/StorageFilterSection/storageFilterSection.types";

export default function StorageFilterSection({
  mobileFilterSidebar,
  filters,
  storages,
  storageSearchTerm,
  onStorageSearchChange,
  onFilterChange,
}: StorageFilterSectionProps) {
  const {
    storageDropdownRef, setShowStorageDropdown, showStorageDropdown, filteredStorages,
    sortedStorages,
  } = mobileFilterSidebar;

  return (
    <div>
      <h4 className="text-[13px] font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-4 bg-secondary rounded-full"></span>
        Storage Capacity
      </h4>
      <div ref={storageDropdownRef} className="relative">
        {/* Dropdown Button */}
        <button
          onClick={() => setShowStorageDropdown(!showStorageDropdown)}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-medium text-gray-700 bg-white flex items-center justify-between hover:border-gray-300 transition-colors focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
        >
          <span>
            {filters.storage
              ? nodeOf(nameById(storages, filters.storage) || "Select Storage")
              : "Select Storage"}
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={`transition-transform ${showStorageDropdown ? "rotate-180" : ""}`}
          >
            <path d="M2 5l5 5 5-5" />
          </svg>
        </button>

        {/* Search Input */}
        {showStorageDropdown && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
            <input
              type="text"
              placeholder="Search storage..."
              value={storageSearchTerm}
              onChange={(e) => onStorageSearchChange(e.target.value)}
              className="w-full px-4 py-2 border-b border-gray-100 text-[12px] focus:outline-none focus:ring-0"
              autoFocus
            />

            {/* Dropdown Options */}
            <div className="max-h-48 overflow-y-auto">
              {filteredStorages.length > 0 ? (
                sortedStorages.map((storage) => (
                  <button
                    key={idKey(storage)}
                    onClick={() => {
                      onFilterChange("storage", String(fieldsOf(storage).id));
                      setShowStorageDropdown(false);
                      onStorageSearchChange("");
                    }}
                    className={`w-full px-4 py-2.5 text-left text-[13px] font-medium transition-colors ${
                                filters.storage === String(fieldsOf(storage).id)
                                  ? "bg-secondary/10 text-secondary border-l-2 border-secondary"
                                  : "text-gray-700 hover:bg-gray-50 border-l-2 border-transparent"
                              }`}
                  >
                    {nodeOf(fieldsOf(storage).name)}
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-center text-[12px] text-gray-600">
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
