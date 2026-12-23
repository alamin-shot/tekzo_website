import { nodeOf, idKey } from "@/lib/render";
import {
  nameById,
  hasItems,
} from "@/Components/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import { mapList, fieldsOf } from "@/lib/json";
import type { useDesktopFilterBar } from "@/Components/PreownedDevice/FilterSidebar/DesktopFilterBar/hooks/useDesktopFilterBar";
import type { UsedFilterValues } from "@/types/props/product";

type ConditionFilterItemProps = Pick<
  ReturnType<typeof useDesktopFilterBar>,
  | "conditionDropdownRef" | "setShowConditionDropdown" | "showConditionDropdown"
> & {
  filters: UsedFilterValues;
  conditions: unknown;
  onFilterChange: (key: string, value: string) => void;
};

export default function ConditionFilterItem({
  conditionDropdownRef,
  setShowConditionDropdown,
  showConditionDropdown,
  filters,
  conditions,
  onFilterChange,
}: ConditionFilterItemProps) {
  return (
    <>
      <div className="flex items-center gap-4">
        <label className="text-[12px] text-gray-600 shrink-0">
          Condition:
        </label>
        <div ref={conditionDropdownRef} className="relative">
          {/* Dropdown Button */}
          <button
            onClick={() =>
              setShowConditionDropdown(!showConditionDropdown)
            }
            className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium text-gray-700 bg-white border border-gray-200 flex items-center gap-2 hover:border-gray-300 transition-colors focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
          >
            <span>
              {filters.condition
                ? nodeOf(nameById(conditions, filters.condition) || "Select")
                : "Select Condition"}
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={`transition-transform ${showConditionDropdown ? "rotate-180" : ""}`}
            >
              <path d="M2 4l4 4 4-4" />
            </svg>
          </button>

          {/* Dropdown Menu (No Search) */}
          {showConditionDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[200px]">
              <div className="max-h-40 overflow-y-auto">
                {hasItems(conditions) ? (
                  mapList(conditions, (condition) => (
                    <button
                      key={idKey(condition)}
                      onClick={() => {
                        onFilterChange("condition", String(fieldsOf(condition).id));
                        setShowConditionDropdown(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-[12px] font-medium transition-colors ${
                              filters.condition === String(fieldsOf(condition).id)
                                ? "bg-secondary/10 text-secondary border-l-2 border-secondary"
                                : "text-gray-700 hover:bg-gray-50 border-l-2 border-transparent"
                            }`}
                    >
                      {nodeOf(fieldsOf(condition).name)}
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-2 text-center text-[12px] text-gray-600">
                    No conditions found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* VR Bar */}
      <div className="w-px h-6 bg-gray-100" />
    </>
  );
}
