import { nodeOf } from "@/lib/render";
import { batteryLabel } from "@/helpers/batteryLabel";
import { Heart } from "lucide-react";
import { mapOpt, rec } from "@/lib/json";
import { formatHtml } from "@/helpers/formatHtml";
import type { useDeviceSidebar } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebar";

type ProductInfoPanelProps = Pick<
  ReturnType<typeof useDeviceSidebar>,
  | "lst" | "handleWishlistToggle" | "isWishlisted"
> & {
  isOutOfStock: boolean;
};

export default function ProductInfoPanel({ lst, handleWishlistToggle, isWishlisted, isOutOfStock }: ProductInfoPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-1">
            {nodeOf(lst?.product_name)}
          </h3>
          <div className="mb-2">
            <p className="text-lg sm:text-xl font-bold text-primary mb-1">
              ৳{nodeOf(lst?.regular_price)}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-gray-600">
            {nodeOf(lst?.headline || "Original Region")}
          </p>
        </div>
        <button
          onClick={handleWishlistToggle}
          className={`p-2 rounded-full transition-all duration-200 ${
                    isWishlisted
                      ? "bg-red-50 text-red-500"
                      : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                  }`}
        >
          <Heart
            size={18}
            className={isWishlisted ? "fill-red-500" : ""}
          />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {mapOpt(lst?.attributes, (a, i) => (
          <div key={i} className="bg-gray-50 rounded-lg p-3">
            <p className="text-[9px] sm:text-xs text-gray-500 uppercase font-bold mb-1">
              {nodeOf(rec(a)?.name)}
            </p>
            <p className="text-sm sm:text-base font-bold text-secondary">
              {nodeOf(rec(a)?.value)}
            </p>
          </div>
        ))}

        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-[9px] sm:text-xs text-gray-500 uppercase font-bold mb-1">
            Battery Health
          </p>
          <p
            className={`text-sm sm:text-base font-bold ${Number(lst?.battery_health) >= 85 ? "text-secondary" : Number(lst?.battery_health) >= 70 ? "text-amber-600" : "text-red-500"}`}
          >
            {batteryLabel(lst?.battery_health) ?? "Not listed"}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-gray-100">
        <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2">
          Description
        </p>
        <div
          className="text-[11px] sm:text-sm text-gray-600 leading-relaxed rendered-html"
          dangerouslySetInnerHTML={{ __html: formatHtml(lst?.description) }}
        />
      </div>

      <div className="space-y-2 pt-3 border-t border-gray-100">
        <div className="flex justify-between">
          <span className="text-[10px] sm:text-sm text-gray-600">
            Available:
          </span>
          <span
            className={`text-[10px] sm:text-sm font-semibold ${isOutOfStock ? "text-red-500" : "text-green-600"}`}
          >
            {isOutOfStock ? "Out of Stock" : "In Stock"}
          </span>
        </div>
      </div>
    </div>
  );
}
