import { nodeOf } from "@/lib/render";
import type { OrderSummaryView } from "@/types/props/checkout";
import { formatNumber } from "@/lib/formatNumber";

interface ShippingDiscountTotalListProps {
  summary: OrderSummaryView;
}

export default function ShippingDiscountTotalList({ summary }: ShippingDiscountTotalListProps) {
  return (
    <div className="w-full max-w-2xl mx-auto text-left border border-gray-100 rounded-2xl overflow-hidden">
      <div className="divide-y divide-gray-100">
        {summary.lines.map((line, i) => (
          <div key={i} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
            <div className="min-w-0">
              <p className="font-semibold text-gray-800 truncate">{nodeOf(line.name)}</p>
              {line.variant && <p className="text-xs text-gray-500">{line.variant}</p>}
            </div>
            <div className="text-right shrink-0 text-gray-700">
              <span className="text-gray-500">×{nodeOf(line.quantity)}</span>{" "}
              <span className="font-semibold">৳{formatNumber(Number(line.price || 0))}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-gray-50 px-5 py-3 text-sm space-y-1">
        {Number(summary.shippingCharge) > 0 && (
          <div className="flex justify-between text-gray-600"><span>Shipping</span><span>৳{formatNumber(Number(summary.shippingCharge))}</span></div>
        )}
        {Number(summary.discountAmount) > 0 && (
          <div className="flex justify-between text-gray-600"><span>Discount</span><span>-৳{formatNumber(Number(summary.discountAmount))}</span></div>
        )}
        <div className="flex justify-between font-bold text-gray-900"><span>Total</span><span>৳{formatNumber(Number(summary.grandTotal || 0))}</span></div>
        {nodeOf(summary.paymentMethod && (
          <div className="flex justify-between text-gray-500 text-xs pt-1">
            <span>Payment</span>
            <span className="uppercase">{nodeOf(summary.paymentMethod)}{summary.paymentStatus ? " · " : ""}{nodeOf(summary.paymentStatus)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
