import { mapList, fieldsOf } from "@/lib/json";
import { TIER_STYLES } from "@/Components/Dashboard/EliteStatus/EliteContent/eliteContent.data";
import TierTabButton from "@/Components/Dashboard/EliteStatus/EliteContent/TierTabButton";
import { idKey } from "@/lib/render";
import type { Dispatch } from "react";

interface TierTabsProps {
  tiers: unknown;
  activeId: unknown;
  getTierStatus: (tierId: unknown) => "future" | "current" | "unlocked";
  setActiveId: Dispatch<unknown>;
}

export default function TierTabs({ tiers, activeId, getTierStatus, setActiveId }: TierTabsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {mapList(tiers, (tier, i) => {
        const t = fieldsOf(tier);
        const isActive = activeId === t.id;
        const status = getTierStatus(t.id);
        const style = TIER_STYLES[i % TIER_STYLES.length];

        return (
          <TierTabButton
            key={idKey(tier)}
            setActiveId={setActiveId}
            t={t}
            isActive={isActive}
            style={style}
            status={status}
          />
        );
      })}
    </div>
  );
}
