import Link from "next/link";
import { Wallet } from "lucide-react";
import type { SpendingOverviewCardProps } from "@/types/props/dashboard";
import { compact, currencySymbol, money } from "@/lib/dashboard/format";
import NotchedCard from "../ui/NotchedCard";
import GrowthBadge from "../ui/GrowthBadge";
import SpendingBars from "../charts/SpendingBars";
import CardActions from "./CardActions";

export default function SpendingOverviewCard({ months, spend, twelveMonthTotal }: SpendingOverviewCardProps) {
  const sym = currencySymbol(spend.currency);

  return (
    <NotchedCard actions={<CardActions href="/dashboard/all-orders" label="All orders" />} className="flex flex-col p-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pr-12">
        <h2 className="text-[15px] text-dash-text-secondary">Spending Overview</h2>
        <ul className="flex gap-3 text-[11px] text-dash-text-secondary">
          <li className="flex items-center gap-1.5">
            <span className="bg-hatch size-2.5 rounded-full border border-dash-border bg-dash-pill-bg text-dash-text-primary/15" aria-hidden />
            Online
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-dash-pill-bg-hover" aria-hidden />
            In-store
          </li>
        </ul>
      </div>

      <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_196px]">
        <div className="overflow-x-auto">
          <div className="min-w-[420px]">
            <SpendingBars months={months} symbol={sym} />
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:pb-10">
          <div>
            <p className="text-[42px] font-light leading-none tracking-tight">
              {sym}
              {compact(twelveMonthTotal)}
            </p>
            <p className="mt-2 text-xs text-dash-text-secondary">Spent in 12 months</p>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[26px] font-light leading-none tracking-tight">
                {sym}
                {compact(spend.thisMonth)}
              </p>
              <GrowthBadge percent={spend.changePercent} />
            </div>
            <p className="mt-2 text-xs text-dash-text-secondary">
              This month vs {sym}
              {compact(spend.lastMonth)} last month
            </p>
          </div>
          {spend.due > 0 ? (
            // amount-due box: PayNowModal's rose "due" box (all-orders)
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-rose-500/20 bg-rose-500/10 p-2 pl-3">
              <div>
                <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{money(spend.due, spend.currency)}</p>
                <p className="text-[10px] font-semibold text-rose-600 dark:text-rose-400">Amount due</p>
              </div>
              <Link
                href="/dashboard/all-orders"
                className="flex items-center gap-1 rounded-full bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-700"
              >
                <Wallet className="size-3" aria-hidden /> Pay now
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </NotchedCard>
  );
}
