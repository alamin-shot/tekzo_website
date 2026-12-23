import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";

export function useTrackingTab() {
  const { tracking, profile, links, copyToClipboard, theme } = useAffiliate();
  const isLight = theme === "light";

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Aggregated totals across all links
  const aggregatedStats = useMemo(() => {
    const totalLinks = links.length;
    const totalClicks = links.reduce((sum, l) => sum + (l.totalClicks || 0), 0);
    const uniqueVisitors = links.reduce(
      (sum, l) => sum + (l.uniqueVisitors || 0),
      0
    );
    const totalOrders = links.reduce((sum, l) => sum + (l.ordersCount || 0), 0);
    const totalCommission = links.reduce(
      (sum, l) => sum + (l.totalCommission || 0),
      0
    );
    const totalSales = links.reduce((sum, l) => sum + (l.totalSales || 0), 0);
    const cr =
      totalClicks > 0
        ? ((totalOrders / totalClicks) * 100).toFixed(2) + "%"
        : "0.00%";

    return {
      totalLinks,
      totalClicks: totalClicks || tracking.totalClicks,
      uniqueVisitors: uniqueVisitors || tracking.uniqueVisitors,
      totalOrders,
      totalCommission,
      totalSales,
      conversionRate: cr !== "0.00%" ? cr : tracking.conversionRate,
    };
  }, [links, tracking]);

  const handleCopyCode = async () => {
    const ok = await copyToClipboard(tracking.masterCode, "Tracking Code");
    if (ok) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    }
  };

  const handleCopyUrl = async () => {
    const ok = await copyToClipboard(tracking.primaryUrl, "Primary Referral URL");
    if (ok) {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    }
  };

  const handleSocialShare = (platform: string) => {
    const url = encodeURIComponent(tracking.primaryUrl);
    const text = encodeURIComponent(
      `Check out authentic gadgets and gear at Tekzo Tech Bangladesh! Use referral: ${tracking.masterCode}`
    );

    if (platform === "whatsapp") {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=${url}&text=${text}`, "_blank");
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
    }
  };

  return {
    isLight, setIsCreateModalOpen, aggregatedStats, tracking, handleCopyCode, copiedCode,
    handleCopyUrl, copiedUrl, handleSocialShare, isCreateModalOpen,
  };
}
