import { useMemo } from "react";
import type { AffiliateDerivedStats } from "@/types/props/affiliate";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";

type UseAffiliateStatsParams = Pick<
  ReturnType<typeof useAffiliateData>,
  | "transactions" | "orders" | "tracking"
>;

export function useAffiliateStats({ transactions, orders, tracking }: UseAffiliateStatsParams) {
  // ─── Derived statistics ────────────────────────────────────────────────────
  const derivedStats = useMemo<AffiliateDerivedStats>(() => {
    const sum = <T,>(list: T[], pick: (x: T) => number) => list.reduce((s, x) => s + (Number(pick(x)) || 0), 0);
    const txnSum = (type: string, status: string) =>
      sum(transactions.filter((t) => t.type === type && t.status === status), (t) => t.amount);

    const totalOrdersCount = orders.length;
    const grossSalesTotal = sum(orders, (o) => o.orderValue);
    const approvedCommissions = sum(
      orders.filter((o) => o.commissionStatus === "Approved" || o.commissionStatus === "Disbursed"),
      (o) => o.commission,
    );
    const pendingCommissions = sum(orders.filter((o) => o.commissionStatus === "Pending Clearance"), (o) => o.commission);
    const totalBonuses = txnSum("Performance Bonus", "Completed");
    const totalPayouts = txnSum("Payout Withdrawn", "Completed");
    const pendingPayouts = txnSum("Payout Withdrawn", "Processing");
    const totalAdjustments = txnSum("Return Adjustment", "Completed");
    const totalClicks = tracking.totalClicks;

    return {
      totalOrdersCount,
      deliveredOrders: orders.filter((o) => o.status === "Delivered").length,
      grossSalesTotal,
      approvedCommissions,
      pendingCommissions,
      lifetimeEarnings: approvedCommissions + totalBonuses,
      totalPayouts,
      pendingPayouts,
      totalBonuses,
      totalAdjustments,
      availableBalance: Math.max(0, approvedCommissions + totalBonuses - totalPayouts - pendingPayouts - totalAdjustments),
      totalClicks,
      conversionRate: `${totalClicks > 0 ? ((totalOrdersCount / totalClicks) * 100).toFixed(2) : "0.00"}%`,
      averageOrderValue: totalOrdersCount > 0 ? Math.round(grossSalesTotal / totalOrdersCount) : 0,
    };
  }, [orders, transactions, tracking.totalClicks]);

  return { derivedStats };
}
