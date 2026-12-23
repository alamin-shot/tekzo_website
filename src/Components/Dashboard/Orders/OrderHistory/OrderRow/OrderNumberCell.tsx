import Link from "next/link";
import { Calendar } from "lucide-react";
import { toDateInput } from "@/lib/json";
import type { useOrderRow } from "@/Components/Dashboard/Orders/OrderHistory/OrderRow/hooks/useOrderRow";

type OrderNumberCellProps = Pick<ReturnType<typeof useOrderRow>, "o">;

export default function OrderNumberCell({ o }: OrderNumberCellProps) {
  return (
    <td className="px-6 py-4 text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
      <Link href={`/dashboard/order-status/${String(o.id)}`} className="block">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {o.created_at
            ? new Date(toDateInput(o.created_at)).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "N/A"}
        </span>
      </Link>
    </td>
  );
}
