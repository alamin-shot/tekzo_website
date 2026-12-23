import { useAffiliate } from "@/context/AffiliateContext";
import { useMemo } from "react";

export function useTrafficSourceChart() {
  const { links, theme } = useAffiliate();
  const isLight = theme === "light";

  // Aggregate traffic sources across all links
  const aggregatedSources = useMemo(() => {
    const totals: Record<string, { clicks: number; uniques: number; orders: number; revenue: number; color: string; text: string }> = {
      YouTube: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-red-500", text: isLight ? "text-red-600" : "text-red-400" },
      Facebook: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-blue-500", text: isLight ? "text-blue-600" : "text-blue-400" },
      Instagram: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-pink-500", text: isLight ? "text-pink-600" : "text-pink-400" },
      Telegram: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-sky-500", text: isLight ? "text-sky-600" : "text-sky-400" },
      Direct: { clicks: 0, uniques: 0, orders: 0, revenue: 0, color: "bg-amber-500", text: isLight ? "text-amber-600" : "text-amber-400" },
    };

    let totalAllClicks = 0;

    links.forEach((l) => {
      if (l.sourcesBreakdown && Array.isArray(l.sourcesBreakdown)) {
        l.sourcesBreakdown.forEach((item) => {
          const key = item.source || "Direct";
          if (!totals[key]) {
            totals[key] = {
              clicks: 0,
              uniques: 0,
              orders: 0,
              revenue: 0,
              color: "bg-purple-500",
              text: isLight ? "text-purple-600" : "text-purple-400",
            };
          }
          totals[key].clicks += item.clicks || 0;
          totals[key].uniques += item.uniques || 0;
          totals[key].orders += item.orders || 0;
          totals[key].revenue += item.revenue || 0;
          totalAllClicks += item.clicks || 0;
        });
      }
    });

    return Object.entries(totals)
      .map(([name, data]) => ({
        name,
        clicks: data.clicks,
        uniques: data.uniques,
        orders: data.orders,
        revenue: data.revenue,
        percentage:
          totalAllClicks > 0
            ? Math.round((data.clicks / totalAllClicks) * 100)
            : 0,
        conversionRate:
          data.clicks > 0
            ? ((data.orders / data.clicks) * 100).toFixed(2) + "%"
            : "0.00%",
        color: data.color,
        text: data.text,
      }))
      .filter((item) => item.clicks > 0)
      .sort((a, b) => b.clicks - a.clicks);
  }, [links, isLight]);

  return { isLight, aggregatedSources };
}
