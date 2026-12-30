import { formatNumber } from "@/lib/formatNumber";
import type { UsedModelStock } from "@/types/components/PreownedDevice/usedModel.types";

/** The lowest price and the number of phones on sale, next to the page's heading. */
export default function StockSummary({ stock: { availableCount, lowestPrice, isSoldOut } }: { stock: UsedModelStock }) {
  if (availableCount === null) return null;

  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
      {lowestPrice !== null && <span className="text-xl lg:text-2xl font-bold text-gray-900">{`From ৳${formatNumber(lowestPrice)}`}</span>}
      <span className={`rounded-lg px-2.5 py-1 text-sm font-semibold ${isSoldOut ? "bg-gray-200 text-gray-700" : "bg-teal-50 text-teal-700"}`}>
        {isSoldOut ? "Sold out" : `${availableCount} available`}
      </span>
    </p>
  );
}
