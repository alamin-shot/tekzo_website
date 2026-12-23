import { fieldsOf } from "@/lib/json";
import { keyFrom, nodeOf } from "@/lib/render";
import type { useMobileFilterSidebar } from "@/Components/Marketplace/MobileFilterSidebar/hooks/useMobileFilterSidebar";

type BrandFilterListProps = Pick<
  ReturnType<typeof useMobileFilterSidebar>,
  | "filteredBrands" | "selectedBrand" | "selectBrand"
>;

export default function BrandFilterList({ filteredBrands, selectedBrand, selectBrand }: BrandFilterListProps) {
  return (
    <div className="space-y-1.5 overflow-y-auto pr-3 flex-1 scrollbar-hide">
      {filteredBrands.length > 0 ? (
        filteredBrands.map((brand) => {
          const isChecked = selectedBrand === fieldsOf(brand).slug;
          return (
            <label
              key={keyFrom(fieldsOf(brand).slug)}
              onClick={() => selectBrand(fieldsOf(brand).slug)}
              className={`
                      flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 select-none group
                      ${
                        isChecked
                          ? "bg-secondary/10 border border-secondary/20 text-secondary"
                          : "hover:bg-slate-50/80 border border-transparent text-slate-600 hover:text-slate-900"
                      }
                    `}
            >
              {/* Custom Styled Radio Button */}
              <div
                className={`
                        w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200
                        ${
                          isChecked
                            ? "bg-secondary text-white shadow-sm shadow-secondary/30 scale-105"
                            : "border-2 border-slate-200 group-hover:border-slate-300 bg-white"
                        }
                      `}
              >
                {isChecked && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
              <span className="text-sm font-medium tracking-tight">
                {nodeOf(fieldsOf(brand).name)}
              </span>
            </label>
          );
        })
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <svg
            className="w-12 h-12 text-slate-300 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-sm text-slate-500 font-medium">
            No brands found
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Try a different search term
          </p>
        </div>
      )}
    </div>
  );
}
