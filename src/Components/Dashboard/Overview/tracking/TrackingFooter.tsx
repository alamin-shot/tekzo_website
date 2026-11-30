import Link from "next/link";
import { ArrowUpRight, Wallet } from "lucide-react";
import type { TrackingFooterProps } from "@/types/props/dashboard";
import { money } from "@/lib/dashboard/format";

export default function TrackingFooter({ due, total, currency, trackingUrl }: TrackingFooterProps) {
  return (
    <div className="mt-3 flex items-center justify-between gap-2 px-1 pt-1">
      <div className="min-w-0">
        <p className="text-lg font-semibold leading-tight">{money(due > 0 ? due : total, currency)}</p>
        <p className="text-[11px] text-dash-text-secondary">{due > 0 ? "due on this order" : "paid in full"}</p>
      </div>
      <div className="flex gap-1.5">
        {due > 0 ? (
          // Repay is handled by the existing Pay Now modal on the orders page.
          <Link
            href="/dashboard/all-orders"
            className="flex items-center gap-1 rounded-full bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
          >
            <Wallet className="size-3.5" aria-hidden /> Pay now
          </Link>
        ) : null}
        {trackingUrl ? (
          <a
            href={trackingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:opacity-90 dark:bg-white dark:text-slate-900"
          >
            Track <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        ) : null}
      </div>
    </div>
  );
}
