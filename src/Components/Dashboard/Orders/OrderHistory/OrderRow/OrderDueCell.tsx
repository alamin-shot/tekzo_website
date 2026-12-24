import Link from "next/link";
import { isOrderPayable } from "@/helpers/Dashboard/orderStatus";
import type { useOrderRow } from "@/hooks/Dashboard/Orders/OrderHistory/OrderRow/useOrderRow";
import { formatNumber } from "@/lib/formatNumber";

type OrderDueCellProps = Pick<ReturnType<typeof useOrderRow>, "o"> & {
  order: unknown;
};

export default function OrderDueCell({ o, order }: OrderDueCellProps) {
  return (
    <td className="px-6 py-4 text-xs font-semibold whitespace-nowrap">
      <Link href={`/dashboard/order-status/${String(o.id)}`} className="block">
        {o.due_amount != null ? (
          <span
            className={
              isOrderPayable(order)
                ? "text-rose-600 dark:text-rose-400 font-bold"
                : Number(o.due_amount) > 0
                  ? "text-slate-400 dark:text-slate-500 font-semibold"
                  : "text-emerald-600 dark:text-emerald-400 font-semibold"
            }
          >
            ৳{formatNumber(Number(o.due_amount))}
          </span>
        ) : (
          <span className="text-slate-300 dark:text-slate-600">—</span>
        )}
      </Link>
    </td>
  );
}
