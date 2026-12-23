import { useMemo } from "react";
import type { usePromotedProductsTabState } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTabState";

type UsePromotedProductsTabFilteredProductsParams = Pick<
  ReturnType<typeof usePromotedProductsTabState>,
  | "promotedProducts" | "searchTerm" | "statusFilter" | "sortBy"
>;

export function usePromotedProductsTabFilteredProducts({ promotedProducts, searchTerm, statusFilter, sortBy }: UsePromotedProductsTabFilteredProductsParams) {
  // Aggregate Metrics across promoted products
  const summaryMetrics = useMemo(() => {
    const list = promotedProducts || [];
    const totalPromotions = list.length;
    const runningCount = list.filter((p) => p.status === "Running").length;
    const totalClicks = list.reduce((sum, p) => sum + (p.totalClicks || 0), 0);
    const totalPurchases = list.reduce(
      (sum, p) => sum + (p.totalPurchases || 0),
      0
    );
    const totalCommission = list.reduce(
      (sum, p) => sum + (p.totalCommission || 0),
      0
    );
    const avgConversionRate =
      totalClicks > 0
        ? ((totalPurchases / totalClicks) * 100).toFixed(2)
        : "0.00";

    return {
      totalPromotions,
      runningCount,
      totalClicks,
      totalPurchases,
      totalCommission,
      avgConversionRate,
    };
  }, [promotedProducts]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    const result = (promotedProducts || []).filter((p) => {
      const q = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.productName?.toLowerCase().includes(q) ||
        p.productSlug?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "all" || p.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "clicks-desc") {
        return (b.totalClicks || 0) - (a.totalClicks || 0);
      }
      if (sortBy === "purchases-desc") {
        return (b.totalPurchases || 0) - (a.totalPurchases || 0);
      }
      if (sortBy === "commission-desc") {
        return (b.totalCommission || 0) - (a.totalCommission || 0);
      }
      if (sortBy === "price-desc") {
        return (b.price || 0) - (a.price || 0);
      }
      return 0;
    });

    return result;
  }, [promotedProducts, searchTerm, statusFilter, sortBy]);

  return { summaryMetrics, filteredProducts };
}
