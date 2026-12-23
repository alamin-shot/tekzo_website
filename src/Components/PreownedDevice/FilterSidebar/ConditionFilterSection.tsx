import { nodeOf, idKey } from "@/lib/render";
import {
  nameById,
  hasItems,
} from "@/Components/PreownedDevice/FilterSidebar/filterSidebar.helpers";
import { mapList, fieldsOf } from "@/lib/json";
import type { useMobileFilterSidebar } from "@/Components/PreownedDevice/FilterSidebar/hooks/useMobileFilterSidebar";
import type { UsedFilterValues } from "@/types/props/product";

type ConditionFilterSectionProps = Pick<
  ReturnType<typeof useMobileFilterSidebar>,
  | "conditionDropdownRef" | "setShowConditionDropdown" | "showConditionDropdown"
> & {
  filters: UsedFilterValues;
  conditions: unknown;
  onFilterChange: (key: string, value: string) => void;
};

export default function ConditionFilterSection({
  conditionDropdownRef,
  setShowConditionDropdown,
  showConditionDropdown,
  filters,
  conditions,
  onFilterChange,
}: ConditionFilterSectionProps) {
  return (
    <div>
      <h4 className="text-[13px] font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span className="w-1 h-4 bg-secondary rounded-full"></span>
        Condition
      </h4>
      <div ref={conditionDropdownRef} className="relative">
        {/* Dropdown Button */}
        <button
          onClick={() =>
            setShowConditionDropdown(!showConditionDropdown)
          }
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-[13px] font-medium text-gray-700 bg-white flex items-center justify-between hover:border-gray-300 transition-colors focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
        >
          <span>
            {filters.condition
              ? nodeOf(nameById(conditions, filters.condition) || "Select Condition")
              : "Select Condition"}
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={`transition-transform ${showConditionDropdown ? "rotate-180" : ""}`}
          >
            <path d="M2 5l5 5 5-5" />
          </svg>
        </button>

        {/* Dropdown Options (No Search) */}
        {showConditionDropdown && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
            {/* Dropdown Options */}
            <div className="max-h-48 overflow-y-auto">
              {hasItems(conditions) ? (
                mapList(conditions, (condition) => (
                  <button
                    key={idKey(condition)}
                    onClick={() => {
                      onFilterChange(
                        "condition",
                        String(fieldsOf(condition).id),
                      );
                      setShowConditionDropdown(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-[13px] font-medium transition-colors ${
                                filters.condition === String(fieldsOf(condition).id)
                                  ? "bg-secondary/10 text-secondary border-l-2 border-secondary"
                                  : "text-gray-700 hover:bg-gray-50 border-l-2 border-transparent"
                              }`}
                  >
                    {nodeOf(fieldsOf(condition).name)}
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-center text-[12px] text-gray-600">
                  No conditions found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
