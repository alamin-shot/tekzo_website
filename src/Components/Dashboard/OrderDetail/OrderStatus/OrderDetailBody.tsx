import { nodeOf } from "@/lib/render";
import { orderStatusBadge } from "@/helpers/Dashboard/orderStatus";
import Link from "next/link";
import { FiMessageSquare } from "react-icons/fi";
import DeliverTo from "@/Components/OrderSuccess/DeliverTo";
import { OrderStepper } from "@/Components/Dashboard/OrderDetail/OrderStatus/OrderStepper";
import { OrderTimeline } from "@/Components/Dashboard/OrderDetail/OrderStatus/OrderTimeline";
import { OrderSummary } from "@/Components/Dashboard/OrderDetail/OrderStatus/OrderSummary";
import type { OrderDetailView } from "@/types/props/dashboard";

interface OrderDetailBodyProps {
  order: OrderDetailView;
}

export default function OrderDetailBody({ order }: OrderDetailBodyProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-slate-100 dark:border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono font-bold text-dash-accent-strong px-3 py-1 rounded-full bg-[#02a98e]/10 border border-[#02a98e]/25">
            #{nodeOf(order.invoiceNumber)}
          </span>
          {(() => {
            const badge = orderStatusBadge({ name: order.currentStatus });
            const StatusIcon = badge.icon;
            return (
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${badge.style}`}>
                <StatusIcon className="w-3.5 h-3.5" />
                {nodeOf(order.currentStatus)}
              </span>
            );
          })()}
        </div>

        <Link
          href="/contact-us"
          className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-dash-accent-strong transition cursor-pointer text-xs font-bold"
        >
          <FiMessageSquare size={15} />
          <span>Need Help?</span>
        </Link>
      </div>

      <DeliverTo
        recipient={order.recipient}
        variant="row"
        className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.06]"
      />
      <OrderStepper currentStatus={order.currentStatus} />
      <div className="h-px bg-slate-100 dark:bg-white/[0.06] my-4" />
      <OrderTimeline timeline={order.timeline} />
      <OrderSummary subtotal={order.subtotal} shipping={order.shipping} />
    </div>
  );
}
