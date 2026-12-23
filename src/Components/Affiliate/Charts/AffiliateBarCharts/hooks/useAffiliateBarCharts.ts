import { useAffiliate } from "@/context/AffiliateContext";
import { useState } from "react";
import {
  type Period,
  REVENUE_DATA,
} from "@/Components/Affiliate/Charts/AffiliateBarCharts/affiliateBarCharts.data";

export function useAffiliateBarCharts() {
  const { isLight } = useAffiliate();
  const [period, setPeriod] = useState<Period>("weekly");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const currentData = REVENUE_DATA[period];
  const max = Math.max(...currentData.items.map((i) => i.revenue));
  const ticks = [1, 0.75, 0.5, 0.25, 0];

  return { isLight, period, setPeriod, currentData, ticks, max, setHoveredIndex, hoveredIndex };
}
