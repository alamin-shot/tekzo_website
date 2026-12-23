import { ArrowUpDown } from "lucide-react";
import FilterList from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/FilterList";
import type { useProductReview } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/hooks/useProductReview";

interface HeaderFiltersSectionProps {
  productReview: ReturnType<typeof useProductReview>;
}

export default function HeaderFiltersSection({ productReview }: HeaderFiltersSectionProps) {
  const {
    filterStar, setShowSortMenu, showSortMenu, setShowFilterMenu, sortBy, setSortBy,
    setPage,
  } = productReview;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
      <h2 className="text-xl font-bold text-gray-700">
        Product Reviews
        {filterStar > 0 && (
          <span className="ml-2 text-sm font-normal text-primary">
            ({filterStar} star)
          </span>
        )}
      </h2>
      <div className="flex gap-3 relative">
        {/* Sort */}
        <div className="relative">
          <button
            onClick={() => {
              setShowSortMenu(!showSortMenu);
              setShowFilterMenu(false);
            }}
            className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl text-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
          >
            <ArrowUpDown size={16} className="text-gray-400" />
            <span>
              Sort:{" "}
              <span className="font-bold text-gray-900 capitalize">
                {sortBy}
              </span>
            </span>
          </button>
          {showSortMenu && (
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden min-w-[130px]">
              {["latest", "highest", "lowest"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    setSortBy(opt);
                    setShowSortMenu(false);
                    setPage(1);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm capitalize hover:bg-gray-50 ${sortBy === opt ? "font-bold text-primary" : "text-gray-700"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter */}
        <FilterList productReview={productReview} />
      </div>
    </div>
  );
}
