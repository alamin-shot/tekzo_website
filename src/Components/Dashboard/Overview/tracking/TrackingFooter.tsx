import Link from "next/link";
import { ArrowUpRight, Wallet } from "lucide-react";
import type { TrackingFooterProps } from "@/types/props/dashboard";
import { money } from "@/helpers/Dashboard/format";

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
            className="dash-btn dash-btn-primary flex items-center gap-1 px-3.5 py-2 text-xs"
          >
            <Wallet className="size-3.5" aria-hidden /> Pay now
          </Link>
        ) : null}
        {trackingUrl ? (
          <a
            href={trackingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dash-btn dash-btn-primary flex items-center gap-1 px-3.5 py-2 text-xs"
          >
            Track <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        ) : null}
      </div>
    </div>
  );
}
