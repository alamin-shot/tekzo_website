import {
  CheckCircle2,
  Clock,
  RotateCcw,
  Sparkles,
  Truck,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { lowerOpt, rec } from "@/lib/json";

/** Statuses an order can no longer be paid in; mirrors the API's repay guard. */
const UNPAYABLE_STATUSES = new Set(["rejected", "return", "cancelled"]);

/**
 * Badge colours and icon for an order status ({ name, color } from the API).
 * Shared by every customer dashboard list so a status looks the same everywhere.
 */
export function orderStatusBadge(status: unknown): { style: string; icon: LucideIcon } {
  switch (lowerOpt(rec(status)?.name)) {
    case "delivered":
    case "complete":
      return { style: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20", icon: CheckCircle2 };
    case "approved":
    case "confirmed":
      return { style: "bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/20", icon: CheckCircle2 };
    case "pending":
      return { style: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20", icon: Clock };
    case "processing":
      return { style: "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20", icon: Sparkles };
    case "shipped":
    case "onway":
      return { style: "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20", icon: Truck };
    case "return":
      return { style: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20", icon: RotateCcw };
    case "cancelled":
    case "rejected":
      return { style: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20", icon: XCircle };
    case "hold":
    default:
      return { style: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20", icon: Clock };
  }
}

/** Whether an order is still open for payment: something is due and it was not rejected or returned. */
export function isOrderPayable(order: unknown): boolean {
  const record = rec(order);
  if (UNPAYABLE_STATUSES.has(lowerOpt(rec(record?.status)?.name) ?? "")) {
    return false;
  }
  return Number(record?.due_amount) > 0;
}

/** Shared class string for an order status badge pill. */
export const ORDER_STATUS_BADGE_CLASS =
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold capitalize";
