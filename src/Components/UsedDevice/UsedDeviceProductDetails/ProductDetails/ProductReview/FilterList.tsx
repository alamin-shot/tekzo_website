import { ListFilter } from "lucide-react";
import type { useProductReview } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/hooks/useProductReview";

interface FilterListProps {
  productReview: ReturnType<typeof useProductReview>;
}

export default function FilterList({ productReview }: FilterListProps) {
  const {
    setShowFilterMenu, showFilterMenu, setShowSortMenu, filterStar, setFilterStar, setPage,
  } = productReview;

  return (
    <div className="relative">
      <button
        onClick={() => {
          setShowFilterMenu(!showFilterMenu);
          setShowSortMenu(false);
        }}
        className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl text-sm border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
      >
        <ListFilter size={16} className="text-gray-400" />
        <span>
          Filter:{" "}
          <span className="font-bold text-gray-900">
            {filterStar > 0 ? `${filterStar} Star` : "All"}
          </span>
        </span>
      </button>
      {showFilterMenu && (
        <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden min-w-[120px]">
          <button
            onClick={() => {
              setFilterStar(0);
              setShowFilterMenu(false);
              setPage(1);
            }}
            className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 ${filterStar === 0 ? "font-bold text-primary" : "text-gray-700"}`}
          >
            All Stars
          </button>
          {[5, 4, 3, 2, 1].map((s) => (
            <button
              key={s}
              onClick={() => {
                setFilterStar(s);
                setShowFilterMenu(false);
                setPage(1);
              }}
              className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 ${filterStar === s ? "font-bold text-primary" : "text-gray-700"}`}
            >
              {s} Star
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
