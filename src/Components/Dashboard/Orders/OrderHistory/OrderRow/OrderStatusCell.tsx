import Link from "next/link";
import { ORDER_STATUS_BADGE_CLASS } from "@/lib/dashboard/orderStatus";
import { nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import type { useOrderRow } from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/hooks/useOrderRow";

type OrderStatusCellProps = Pick<
  ReturnType<typeof useOrderRow>,
  | "o" | "badge" | "StatusIcon"
>;

export default function OrderStatusCell({ o, badge, StatusIcon }: OrderStatusCellProps) {
  return (
    <td className="px-6 py-4 whitespace-nowrap">
      <Link
        href={`/dashboard/order-status/${String(o.id)}`}
        className="flex items-center gap-2 flex-wrap"
      >
        <span
          className={`${ORDER_STATUS_BADGE_CLASS} ${badge.style}`}
        >
          <StatusIcon className="w-3 h-3" />
          <span>{nodeOf(rec(o.status)?.name || "N/A")}</span>
        </span>
      </Link>
    </td>
  );
}
