import { useAffiliate } from "@/context/AffiliateContext";
import { useMemo } from "react";
import { Smartphone, Monitor, Tablet } from "lucide-react";

export function useDeviceBreakdownCard() {
  const { links, theme } = useAffiliate();
  const isLight = theme === "light";

  // Aggregate device metrics
  const deviceStats = useMemo(() => {
    let totalClicks = 0;
    let mobileClicks = 0;
    let desktopClicks = 0;
    let tabletClicks = 0;

    links.forEach((l) => {
      const b = l.devicesBreakdown || { mobile: 70, desktop: 24, tablet: 6 };
      const clicks = l.totalClicks || 0;
      totalClicks += clicks;
      mobileClicks += Math.round((clicks * b.mobile) / 100);
      desktopClicks += Math.round((clicks * b.desktop) / 100);
      tabletClicks += Math.round((clicks * b.tablet) / 100);
    });

    if (totalClicks === 0) {
      return [
        { name: "Mobile", percent: 68, icon: Smartphone, color: isLight ? "text-sky-600 bg-sky-50" : "text-sky-400 bg-sky-500/15" },
        { name: "Desktop", percent: 26, icon: Monitor, color: isLight ? "text-purple-600 bg-purple-50" : "text-purple-400 bg-purple-500/15" },
        { name: "Tablet", percent: 6, icon: Tablet, color: isLight ? "text-amber-600 bg-amber-50" : "text-amber-400 bg-amber-500/15" },
      ];
    }

    return [
      {
        name: "Mobile Devices",
        clicks: mobileClicks,
        percent: Math.round((mobileClicks / totalClicks) * 100),
        icon: Smartphone,
        color: isLight ? "text-sky-600 bg-sky-50" : "text-sky-400 bg-sky-500/15",
      },
      {
        name: "Desktop & Laptops",
        clicks: desktopClicks,
        percent: Math.round((desktopClicks / totalClicks) * 100),
        icon: Monitor,
        color: isLight ? "text-purple-600 bg-purple-50" : "text-purple-400 bg-purple-500/15",
      },
      {
        name: "Tablets & iPads",
        clicks: tabletClicks,
        percent: Math.round((tabletClicks / totalClicks) * 100),
        icon: Tablet,
        color: isLight ? "text-amber-600 bg-amber-50" : "text-amber-400 bg-amber-500/15",
      },
    ];
  }, [links, isLight]);

  return { isLight, deviceStats };
}
