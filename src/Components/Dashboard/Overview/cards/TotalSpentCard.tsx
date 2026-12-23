import type { OverviewSpendCardProps } from "@/types/props/dashboard";
import { compact, currencySymbol } from "@/helpers/Dashboard/format";
import NotchedCard from "../ui/NotchedCard";
import GrowthBadge from "../ui/GrowthBadge";
import CardActions from "./CardActions";

export default function TotalSpentCard({ spend }: OverviewSpendCardProps) {
  const pct = `${Math.round(spend.onlineShare * 100)}%`;
  const sym = currencySymbol(spend.currency);

  return (
    <NotchedCard actions={<CardActions href="/dashboard/all-orders" label="All orders" />} className="flex flex-col">
      <h2 className="text-[15px] leading-tight text-dash-text-secondary">Total Spent</h2>
      <p className="mt-5 flex items-baseline gap-1.5 font-light">
        <span className="text-xl">{sym}</span>
        <span className="text-[34px] leading-none tracking-tight">{compact(spend.total)}</span>
      </p>

      <div
        className="ov-track-x bg-hatch relative mt-5 h-7 rounded-full bg-dash-pill-bg text-dash-text-primary/15"
        role="img"
        aria-label={`${pct} of spending was online`}
      >
        {/* width is data-driven, hence the one style prop */}
        <div className="ov-fill-x relative h-full rounded-full bg-dash-accent" style={{ width: pct }}>
          <span className="bg-dots absolute -right-1 top-1/2 h-9 w-2.5 -translate-y-1/2 rounded-full border border-dash-border bg-dash-card text-dash-text-primary/30" />
        </div>
      </div>

      <dl className="mt-3 flex justify-between text-[11px]">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-dash-accent" aria-hidden />
          <dt className="text-dash-text-secondary">Online</dt>
          <dd className="font-semibold">
            {sym}
            {compact(spend.online)}
          </dd>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="bg-hatch size-2 rounded-full border border-dash-border bg-dash-pill-bg text-dash-text-primary/15" aria-hidden />
          <dt className="text-dash-text-secondary">In-store</dt>
          <dd className="font-semibold">
            {sym}
            {compact(spend.inStore)}
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between gap-2 rounded-2xl border border-dash-border bg-dash-bg-subtle px-3 py-2.5 pt-2.5">
        <div>
          <p className="text-[10px] text-dash-text-secondary">This month</p>
          <p className="text-sm font-semibold">
            {sym}
            {compact(spend.thisMonth)}
            <span className="ml-1 text-[11px] font-normal text-dash-text-secondary">
              vs {sym}
              {compact(spend.lastMonth)}
            </span>
          </p>
        </div>
        <GrowthBadge percent={spend.changePercent} />
      </div>
    </NotchedCard>
  );
}
