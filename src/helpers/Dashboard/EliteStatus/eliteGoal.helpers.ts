import type { EliteGoal } from "@/types/props/dashboard";
import { isList, rec } from "@/lib/json";
import { toNumber, toNumberOrNull } from "@/helpers/Dashboard/format";

/** The lowest tier the customer has not reached yet, for when the dashboard answer is missing. */
function nextFromTiers(tiers: unknown, points: number): number | null {
  const ahead = (isList(tiers) ? tiers : []).map((tier) => toNumber(rec(tier)?.point)).filter((point) => point > points);
  return ahead.length > 0 ? Math.min(...ahead) : null;
}

/**
 * The points the customer needs next. The goal is the next tier (`elite_progress.next`
 * of the dashboard): `elite.point` of the profile is the tier they already have.
 * At the top tier the goal is that tier itself, reached.
 */
export function eliteGoalOf(user: unknown, tiers: unknown, eliteProgress: unknown): EliteGoal {
  const progress = rec(eliteProgress);
  const points = toNumberOrNull(progress?.points) ?? toNumber(rec(user)?.total_points);
  const next = progress ? toNumberOrNull(rec(progress.next)?.point) : nextFromTiers(tiers, points);
  if (next === null) {
    return { points, required: toNumber(rec(progress?.current)?.point ?? rec(rec(user)?.elite)?.point), left: 0, percent: 100 };
  }
  return { points, required: next, left: Math.max(0, next - points), percent: next > 0 ? Math.min(100, Math.max(0, (points / next) * 100)) : 0 };
}
