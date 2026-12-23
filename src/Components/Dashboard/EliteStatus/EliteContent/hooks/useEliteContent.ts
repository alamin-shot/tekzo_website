import { useState } from "react";
import type { EliteContentProps } from "@/types/props/dashboard";
import { fieldsOf, findIndexList, findList, itemAt, itemOpt, rec } from "@/lib/json";
import { TIER_STYLES } from "@/Components/Dashboard/EliteStatus/EliteContent/eliteContent.data";

type TierStatus = "future" | "current" | "unlocked";

/** Selected tier plus everything the elite page derives from it. */
export function useEliteContent({ user, tiers }: EliteContentProps) {
  const u = rec(user);
  const elite = rec(u?.elite);
  const [activeId, setActiveId] = useState<unknown>(
    elite?.id ?? rec(itemOpt(tiers, 0))?.id ?? null,
  );

  const activeIndex = findIndexList(tiers, (t) => fieldsOf(t).id === activeId);
  const activeTier = rec(itemAt(tiers, activeIndex) ?? itemAt(tiers, 0) ?? null);
  const activeStyle =
    TIER_STYLES[activeIndex % TIER_STYLES.length] ?? TIER_STYLES[0];

  const totalPoints = u?.total_points ?? 0;
  const requiredPoints = elite?.point ?? 0;
  const progress =
    Number(requiredPoints) > 0
      ? Math.min(100, (Number(totalPoints) / Number(requiredPoints)) * 100)
      : 0;
  const pointsLeft = Math.max(0, Number(requiredPoints) - Number(totalPoints));

  // History helpers
  const getHistoryEntry = (tierId: unknown) => {
    const history = u?.elite_history;
    return (history === null || history === undefined ? undefined : findList(history, (h) => fieldsOf(fieldsOf(h).elite).id === tierId)) ?? null;
  };

  const getTierStatus = (tierId: unknown): TierStatus => {
    const inHistory = !!getHistoryEntry(tierId);
    if (!inHistory) return "future";
    if (tierId === elite?.id) return "current";
    return "unlocked";
  };

  const activeStatus = getTierStatus(activeId);
  const activeHistoryEntry = getHistoryEntry(activeId);
  const activeBenefits = rec(rec(activeHistoryEntry)?.elite)?.benefits ?? [];

  return {
    u, elite, activeId, setActiveId, activeTier, activeStyle, totalPoints, requiredPoints,
    progress, pointsLeft, getTierStatus, activeStatus, activeHistoryEntry, activeBenefits,
  };
}
