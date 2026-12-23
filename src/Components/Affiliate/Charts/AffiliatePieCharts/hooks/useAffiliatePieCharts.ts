import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";
import {
  type Period,
  PIE_DATA,
  GAP_DEG,
} from "@/Components/Affiliate/Charts/AffiliatePieCharts/affiliatePieCharts.data";

export function useAffiliatePieCharts() {
  const { isLight } = useAffiliate();
  const [period, setPeriod] = useState<Period>("weekly");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const currentData = PIE_DATA[period];
  const total = currentData.items.reduce((sum, i) => sum + i.value, 0) || 1;
  const slices = currentData.items.map((item, index) => {
    const start = (currentData.items.slice(0, index).reduce((sum, i) => sum + i.value, 0) / total) * 360;
    const sweep = (item.value / total) * 360;
    return { ...item, start: start + GAP_DEG / 2, end: start + sweep - GAP_DEG / 2, mid: start + sweep / 2 };
  });
  const active = activeIndex === null ? null : currentData.items[activeIndex];

  return { isLight, period, setPeriod, currentData, slices, activeIndex, setActiveIndex, active };
}
