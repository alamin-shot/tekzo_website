import { nodeOf } from "@/lib/render";
import { str } from "@/Components/OrderTracking/orderTracking.helpers";
import { toDateInput, lengthOpt } from "@/lib/json";
import OrderItemsSection from "@/Components/OrderTracking/OrderItemsSection";
import type { JsonRecord } from "@/types/json";
import type { useOrderTracking } from "@/Components/OrderTracking/hooks/useOrderTracking";

type TrackedOrderDetailsProps = Pick<
  ReturnType<typeof useOrderTracking>,
  | "trackingId" | "activeStep" | "rawStatus"
> & {
  od: JsonRecord | undefined;
};

export default function TrackedOrderDetails({ od, trackingId, activeStep, rawStatus }: TrackedOrderDetailsProps) {
  return (
    <div className="w-full max-w-5xl mt-8 mb-10 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
            Order Number
          </p>
          <p className="font-semibold text-gray-800">
            {nodeOf(str(od?.order_number, trackingId))}
          </p>
        </div>
        {nodeOf(od?.created_at && (
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
              Order Date
            </p>
            <p className="font-semibold text-gray-800">
              {new Date(toDateInput(od?.created_at)).toLocaleDateString()}
            </p>
          </div>
        ))}
        {od?.total_amount !== undefined && (
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
              Total
            </p>
            <p className="font-semibold text-gray-800">
              ৳{nodeOf(str(od?.total_amount))}
            </p>
          </div>
        )}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
            Status
          </p>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-bold capitalize ${activeStep === "canceled" ? "bg-red-100 text-red-600" : activeStep === "delivered" ? "bg-teal-100 text-teal-600" : "bg-amber-100 text-amber-600"}`}
          >
            {nodeOf(rawStatus || activeStep)}
          </span>
        </div>
      </div>

      {/* Order Items */}
      {Number(lengthOpt(od?.items)) > 0 && (
        <OrderItemsSection od={od} />
      )}
    </div>
  );
}
