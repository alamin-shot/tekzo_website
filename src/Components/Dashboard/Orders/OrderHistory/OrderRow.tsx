import type { OrderHistoryRowProps } from "@/types/props/dashboard";
import Link from "next/link";
import { nodeOf } from "@/lib/render";
import { useOrderRow } from "@/hooks/Dashboard/Orders/OrderHistory/OrderRow/useOrderRow";
import OrderPaidCell from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/OrderPaidCell";
import OrderStatusCell from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/OrderStatusCell";
import OrderNumberCell from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/OrderNumberCell";
import OrderDueCell from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/OrderDueCell";
import OrderRowActions from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/OrderRowActions";
import { formatNumber } from "@/lib/formatNumber";

// ─── Order Row ────────────────────────────────────────────────────────────────
export function OrderRow({ order, onPayNow }: OrderHistoryRowProps) {
  const { o, badge, StatusIcon, handleDownload, dlLoading } = useOrderRow({ order });

  return (
    <tr className="border-b border-slate-100 dark:border-white/[0.04] last:border-b-0 hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
      <td className="px-6 py-4 text-xs font-bold">
        <Link
          href={`/dashboard/order-status/${String(o.id)}`}
          className="text-dash-accent-strong font-mono hover:underline font-bold"
        >
          {nodeOf(o.invoice_number)}
        </Link>
      </td>

      <OrderNumberCell o={o} />

      <td className="px-6 py-4 text-xs font-semibold text-slate-700 dark:text-slate-300 text-center">
        <Link href={`/dashboard/order-status/${String(o.id)}`} className="block">
          <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-[11px] font-bold">
            {nodeOf(o.total_quantity ?? "-")}
          </span>
        </Link>
      </td>

      <td className="px-6 py-4 text-xs font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
        <Link href={`/dashboard/order-status/${String(o.id)}`} className="block">
          ৳{formatNumber(Number(o.grand_total || 0))}
        </Link>
      </td>

      <OrderPaidCell o={o} />

      <OrderDueCell o={o} order={order} />

      <OrderStatusCell o={o} badge={badge} StatusIcon={StatusIcon} />

      {/* Actions */}
      <OrderRowActions
        handleDownload={handleDownload}
        dlLoading={dlLoading}
        order={order}
        onPayNow={onPayNow}
      />
    </tr>
  );
}
