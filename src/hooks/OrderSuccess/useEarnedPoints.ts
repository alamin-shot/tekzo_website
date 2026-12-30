import { useEffect, useState } from "react";
import type { EarnedPoints } from "@/types/pos";
import { rec } from "@/lib/json";
import { earnedPointsOf } from "@/helpers/OrderSuccess/earnedPoints.helpers";
import { POINTS_POPUP_DELAY_MS, POINTS_POPUP_MS } from "@/data/OrderSuccess/earnedPoints.data";

/** The points to announce: once per order (a reload stays quiet), then gone by itself. */
export function useEarnedPoints(order: unknown): EarnedPoints | null {
  const [earned, setEarned] = useState<EarnedPoints | null>(null);

  useEffect(() => {
    const found = earnedPointsOf(order);
    const key = `points_shown:${String(rec(order)?.invoice_number ?? "")}`;
    if (!found || sessionStorage.getItem(key)) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(key, "1");
      setEarned(found);
    }, POINTS_POPUP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [order]);

  useEffect(() => {
    if (!earned) return;
    const timer = setTimeout(() => setEarned(null), POINTS_POPUP_MS);
    return () => clearTimeout(timer);
  }, [earned]);

  return earned;
}
