import { Sparkles, TrendingDown, TrendingUp } from "lucide-react";
import type { GrowthBadgeProps } from "@/types/props/dashboard";
import { ACCENT_CLASSES, TONE_CLASSES } from "./StatusPill";

const BASE = "inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold";

/** spending_growth.change_percent: null = nothing spent last month → "New"; negative → rose, down arrow. */
export default function GrowthBadge({ percent }: GrowthBadgeProps) {
  if (percent === null) {
    return (
      <span className={`${BASE} ${ACCENT_CLASSES}`}>
        <Sparkles className="size-3" aria-hidden /> New
      </span>
    );
  }
  const up = percent >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span className={`${BASE} ${up ? TONE_CLASSES.success : TONE_CLASSES.danger}`}>
      <Icon className="size-3" aria-hidden />
      {up ? "+" : ""}
      {percent}%
    </span>
  );
}
