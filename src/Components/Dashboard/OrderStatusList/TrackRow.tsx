import { nodeOf } from "@/lib/render";
import Link from "next/link";
import { Calendar, ExternalLink, type LucideIcon } from "lucide-react";
import { toDateInput, rec, fieldsOf } from "@/lib/json";
import { ORDER_STATUS_BADGE_CLASS } from "@/helpers/Dashboard/orderStatus";
import type { JsonRecord } from "@/types/json";
import { formatNumber } from "@/lib/formatNumber";

interface TrackRowProps {
  o: JsonRecord;
  badge: { style: string; icon: LucideIcon; };
  StatusIcon: LucideIcon;
}

export default function TrackRow({ o, badge, StatusIcon }: TrackRowProps) {
  return (
    <tr
      className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors"
    >
      <td className="px-6 py-4 text-xs font-bold">
        <Link
          href={`/dashboard/order-status/${String(o.id)}`}
          className="text-dash-accent-strong font-mono hover:underline font-bold"
        >
          {nodeOf(o.invoice_number || `#${String(o.id)}`)}
        </Link>
      </td>

      <td className="px-6 py-4 text-xs font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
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
      </td>

      <td className="px-6 py-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
        <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-[11px] font-bold">
          {nodeOf(o.total_quantity ?? "-")}
        </span>
      </td>

      <td className="px-6 py-4 text-xs font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
        ৳{formatNumber(Number(o.grand_total || 0))}
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span
            className={`${ORDER_STATUS_BADGE_CLASS} ${badge.style}`}
          >
            <StatusIcon className="w-3 h-3" />
            <span>{nodeOf(rec(o.status)?.name || "N/A")}</span>
          </span>
          {nodeOf(rec(o.payment_status)?.method && (
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 font-semibold uppercase">
              {nodeOf(fieldsOf(o.payment_status).method)}
            </span>
          ))}
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <Link
          href={`/dashboard/order-status/${String(o.id)}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-dash-accent-strong hover:text-dash-accent-strong transition-colors"
        >
          <span>Track</span>
          <ExternalLink size={12} />
        </Link>
      </td>
    </tr>
  );
}
