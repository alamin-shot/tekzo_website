"use client";

import AffiliateBarCharts from "@/Components/Affiliate/Charts/AffiliateBarCharts";
import AffiliatePieCharts from "@/Components/Affiliate/Charts/AffiliatePieCharts";
import { useOverviewTab } from "@/Components/Affiliate/Tabs/OverviewTab/hooks/useOverviewTab";
import TotalClicksConversionSection from "@/Components/Affiliate/Tabs/OverviewTab/TotalClicksConversionSection";
import BalanceCards from "@/Components/Affiliate/Tabs/OverviewTab/BalanceCards";
import RecentAttributedOrdersTable from "@/Components/Affiliate/Tabs/OverviewTab/RecentAttributedOrdersTable";

export default function OverviewTab() {
  const overviewTab = useOverviewTab();
  const { isLight, derivedStats, handleNavClick, profile } = overviewTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 4. PRODUCT SALES REVENUE & TOP PRODUCTS PERFORMANCE CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AffiliateBarCharts />
        <AffiliatePieCharts />
      </div>

      {/* 2. KPI METRIC CARDS GRID (iOS SQUIRCLE ICONS) */}
      <BalanceCards
        isLight={isLight}
        derivedStats={derivedStats}
        handleNavClick={handleNavClick}
      />

      {/* 3. SECONDARY STATS STRIP */}
      <TotalClicksConversionSection
        isLight={isLight}
        derivedStats={derivedStats}
        profile={profile}
      />

      {/* 5. ACTIVE PROMO SPOTLIGHT & RECENT ORDERS SPLIT */}
      <RecentAttributedOrdersTable overviewTab={overviewTab} />
    </div>
  );
}
