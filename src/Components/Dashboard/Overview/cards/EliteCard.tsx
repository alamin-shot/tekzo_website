import { Check, Lock } from "lucide-react";
import type { EliteCardProps } from "@/types/props/dashboard";
import { points } from "@/helpers/Dashboard/format";
import NotchedCard from "../ui/NotchedCard";
import CardActions from "./CardActions";

/**
 * Elite status on a regular card, so it doesn't outweigh the spending cards.
 * The Tekzo green (--dash-accent) marks the title, unlocked benefits and the
 * gauge's progress fill; text uses the dash tokens in both themes.
 */
export default function EliteCard({ elite }: EliteCardProps) {
  const caption = !elite.tier
    ? "Earn points to reach your first tier"
    : elite.nextTier
      ? `${points(elite.toNext)} pts to ${elite.nextTier}`
      : "Top tier reached";

  return (
    <NotchedCard
      actions={<CardActions href="/dashboard/elite-status" label="Elite status" />}
      className="grid grid-cols-[1fr_auto] gap-x-3"
    >
      <div className="flex min-w-0 flex-col">
        <h2 className="text-[15px] font-semibold leading-tight text-dash-accent-strong">{elite.tier ? `${elite.tier} Elite` : "Elite"}</h2>
        <p className="mt-5 text-3xl font-light leading-none">{points(elite.points)}</p>
        <p className="mt-1.5 text-[11px] leading-tight text-dash-text-secondary">{caption}</p>

        {elite.benefits.length > 0 ? (
          <ul className="mt-auto space-y-1 pt-4">
            {elite.benefits.slice(0, 3).map((b) => (
              <li key={b.title} className={`flex items-center gap-1.5 text-[11px] ${b.available ? "" : "text-dash-text-secondary"}`}>
                <span
                  className={`grid size-4 place-items-center rounded-full ${b.available ? "bg-dash-accent text-white" : "bg-dash-pill-bg text-dash-text-secondary"}`}
                >
                  {b.available ? <Check className="size-2.5" strokeWidth={3} aria-hidden /> : <Lock className="size-2" strokeWidth={3} aria-hidden />}
                </span>
                {b.title}
                {b.available ? null : <span className="sr-only">(locked)</span>}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* vertical gauge: hatched track = remaining to the next tier, dotted green = progress */}
      <div
        className="mt-10 flex flex-col items-center gap-1.5"
        role="img"
        aria-label={`${elite.percent}% of the way to ${elite.nextTier ?? "the top tier"}`}
      >
        <span className="text-[10px] font-semibold text-dash-text-secondary">{elite.nextPoint !== null ? points(elite.nextPoint) : "Max"}</span>
        <div className="ov-track-y bg-hatch relative flex h-[118px] w-12 flex-col justify-end overflow-hidden rounded-full bg-dash-pill-bg text-dash-text-primary/15">
          <div
            className="ov-fill-y bg-dots w-full rounded-full bg-dash-accent text-slate-900/30 ring-1 ring-inset ring-dash-accent-strong"
            style={{ height: `${Math.max(elite.percent, 16)}%` }}
          />
          <span className="absolute inset-x-0 top-3 text-center text-[10px] font-semibold text-dash-text-primary">
            {elite.nextTier ?? elite.tier}
          </span>
        </div>
        <span className="grid h-8 w-12 place-items-center rounded-xl bg-slate-900 text-[11px] font-semibold text-white dark:bg-white dark:text-slate-900">
          {elite.percent}%
        </span>
        <span className="text-[10px] text-dash-text-secondary">{points(elite.tierPoint)}</span>
      </div>
    </NotchedCard>
  );
}
