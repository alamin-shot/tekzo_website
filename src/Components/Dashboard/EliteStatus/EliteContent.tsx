"use client";

import type { EliteContentProps } from "@/types/props/dashboard";
import { fieldsOf, findIndexList, findList, itemAt, itemOpt, lengthStrict, rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { TIER_STYLES } from "@/Components/Dashboard/EliteStatus/EliteContent/eliteContent.data";
import { useEliteContent } from "@/Components/Dashboard/EliteStatus/EliteContent/hooks/useEliteContent";
import EliteHero from "@/Components/Dashboard/EliteStatus/EliteContent/EliteHero";
import PointsEarnedGoalSection from "@/Components/Dashboard/EliteStatus/EliteContent/PointsEarnedGoalSection";
import BenefitsSection from "@/Components/Dashboard/EliteStatus/EliteContent/BenefitsSection";
import TierTabs from "@/Components/Dashboard/EliteStatus/EliteContent/TierTabs";

export default function EliteContent({ user, tiers }: EliteContentProps) {
  const {
    u, elite, activeId, setActiveId, activeTier, activeStyle, totalPoints, requiredPoints,
    progress, pointsLeft, getTierStatus, activeStatus, activeHistoryEntry, activeBenefits,
  } = useEliteContent({ user, tiers });

  return (
    <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in-50 duration-300">
      {/* ── Hero Banner ── */}
      <EliteHero elite={elite} totalPoints={totalPoints} />

      {/* ── Current Tier Progress ── */}
      {nodeOf(u?.elite && (
        <PointsEarnedGoalSection
          totalPoints={totalPoints}
          requiredPoints={requiredPoints}
          progress={progress}
          pointsLeft={pointsLeft}
        />
      ))}

      {/* ── Tier Tabs ── */}
      {Number(lengthStrict(tiers)) > 0 && (
        <TierTabs
          tiers={tiers}
          activeId={activeId}
          getTierStatus={getTierStatus}
          setActiveId={setActiveId}
        />
      )}

      {/* ── Benefits Section ── */}
      <BenefitsSection
        activeStyle={activeStyle}
        activeTier={activeTier}
        activeStatus={activeStatus}
        activeBenefits={activeBenefits}
        totalPoints={totalPoints}
      />
    </div>
  );
}
