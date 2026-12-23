import { nodeOf } from "@/lib/render";
import { StarRating } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/StarRating";
import { itemAt } from "@/lib/json";
import type { useProductReview } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductReview/hooks/useProductReview";

interface ReviewSummaryCardProps {
  productReview: ReturnType<typeof useProductReview>;
}

export default function ReviewSummaryCard({ productReview }: ReviewSummaryCardProps) {
  const {
    average, total, stars, maxStarCount, setFilterStar, filterStar, setPage,
  } = productReview;

  return (
    <div className="p-4  ">
      <div className="bg-white p-4 lg:p-8 rounded-[26px] flex flex-col md:flex-row justify-between items-center shadow-sm border border-gray-100 ">
        <div className=" flex flex-col items-center md:items-start">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-primary">
              {Number(average).toFixed(1)}
            </span>
            <span className="text-gray-400 text-2xl font-medium">/ 5</span>
            <span className="ml-4 text-gray-400 text-sm">
              {nodeOf(total)} Ratings
            </span>
          </div>
          <StarRating rating={Math.round(Number(average))} size="text-2xl" />
        </div>

        <div className="w-full md:w-72 space-y-3 mt-8 md:mt-0">
          {[5, 4, 3, 2, 1].map((s) => {
            const count = itemAt(stars, s) ?? 0;
            const pct = Math.round((Number(count) / maxStarCount) * 100);
            return (
              <button
                key={s}
                onClick={() => {
                  setFilterStar(filterStar === s ? 0 : s);
                  setPage(1);
                }}
                className={`flex items-center gap-3 text-xs w-full text-left transition-opacity ${filterStar > 0 && filterStar !== s ? "opacity-40" : ""}`}
              >
                <StarRating rating={s} size="text-sm" />
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-5 text-right font-medium text-gray-600">
                  {nodeOf(count)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
