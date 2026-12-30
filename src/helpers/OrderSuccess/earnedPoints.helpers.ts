import type { EarnedPoints } from "@/types/pos";
import { rec } from "@/lib/json";
import { readOrderSummary } from "@/helpers/orderSummary";

/**
 * The points the backend says this order earned, or null when there is nothing
 * to tell: none sent (products without points, stopped orders, older answers), or a payment not confirmed yet.
 * Never worked out here from product points: only the backend knows what it gave.
 */
export function earnedPointsOf(order: unknown): EarnedPoints | null {
  const o = rec(order);
  const points = Number(o?.earned_points ?? 0);
  if (!Number.isFinite(points) || points <= 0 || readOrderSummary(order).paymentPending) return null;
  return { points, isCredited: o?.points_credited !== false };
}
