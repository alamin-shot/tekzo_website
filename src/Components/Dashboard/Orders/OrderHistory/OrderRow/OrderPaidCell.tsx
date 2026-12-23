import Link from "next/link";
import type { useOrderRow } from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/hooks/useOrderRow";

type OrderPaidCellProps = Pick<ReturnType<typeof useOrderRow>, "o">;

export default function OrderPaidCell({ o }: OrderPaidCellProps) {
  return (
    <td className="px-6 py-4 text-xs font-semibold whitespace-nowrap">
      <Link href={`/dashboard/order-status/${String(o.id)}`} className="block">
        {o.payable_amount != null ? (
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
            ৳{Number(o.payable_amount).toLocaleString()}
          </span>
        ) : (
          <span className="text-slate-300 dark:text-slate-600">—</span>
        )}
      </Link>
    </td>
  );
}
