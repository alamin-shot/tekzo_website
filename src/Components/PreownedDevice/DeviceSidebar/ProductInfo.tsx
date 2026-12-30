import { nodeOf } from "@/lib/render";
import { batteryLabel } from "@/helpers/batteryLabel";
import { Heart } from "lucide-react";
import { mapList, rec } from "@/lib/json";
import { formatHtml } from "@/helpers/formatHtml";
import type { useDeviceSidebar } from "@/hooks/PreownedDevice/DeviceSidebar/useDeviceSidebar";

type ProductInfoProps = Pick<
  ReturnType<typeof useDeviceSidebar>,
  | "lst" | "handleWishlistToggle" | "isWishlisted"
>;

export default function ProductInfo({ lst, handleWishlistToggle, isWishlisted }: ProductInfoProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {nodeOf(lst?.product_name)}
          </h3>
          <div className="mb-3">
            <p className="text-2xl font-bold text-primary mb-1">
              ৳{nodeOf(lst?.regular_price)}
            </p>
          </div>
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
            size={20}
            className={isWishlisted ? "fill-red-500" : ""}
          />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {mapList(lst?.attributes, (a, i) => (
          <div key={i} className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 uppercase font-bold mb-1">
              {nodeOf(rec(a)?.name)}
            </p>
            <p className="text-lg font-bold text-secondary">
              {nodeOf(rec(a)?.value)}
            </p>
          </div>
        ))}

        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs text-gray-500 uppercase font-bold mb-1">
            Battery Health
          </p>
          <p
            className={`text-lg font-bold ${Number(lst?.battery_health) >= 85 ? "text-secondary" : Number(lst?.battery_health) >= 70 ? "text-amber-600" : "text-red-500"}`}
          >
            {batteryLabel(lst?.battery_health) ?? "Not listed"}
          </p>
        </div>
      </div>

      <section>
        <p className="pb-3 font-semibold text-gray-700">Description</p>
        <div
          className="text-gray-600 leading-relaxed rendered-html"
          dangerouslySetInnerHTML={{ __html: formatHtml(lst?.description) }}
        />
      </section>
    </div>
  );
}
