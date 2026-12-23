import { useRouter } from "next/navigation";
import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";

interface UseLinkAnalyticsParams {
  linkId: string;
}

export function useLinkAnalytics({ linkId }: UseLinkAnalyticsParams) {
  const router = useRouter();

  const { links, orders, tracking, copyToClipboard, theme } = useAffiliate();
  const isLight = theme === "light";

  const [copiedShort, setCopiedShort] = useState(false);
  const [copiedFull, setCopiedFull] = useState(false);

  // Lookup target link
  const link = useMemo(() => {
    if (!linkId) return null;
    return (
      links.find(
        (l) =>
          l.id?.toLowerCase() === linkId.toLowerCase() ||
          l.linkCode?.toLowerCase() === linkId.toLowerCase()
      ) || null
    );
  }, [links, linkId]);

  // Derived URLs
  const baseUrl = "https://www.tekzo.com.bd";
  const shortUrl = link ? `${baseUrl}/go/${link.linkCode}` : "";
  const fullUrl = link
    ? `${baseUrl}${link.targetPath}?ref=${tracking.masterCode}&link=${link.linkCode}&utm_source=${link.utmSource}&utm_campaign=${link.campaignName || "campaign"}`
    : "";

  const handleCopyShort = async () => {
    if (!shortUrl) return;
    const ok = await copyToClipboard(shortUrl, "Short Tracking Link");
    if (ok) {
      setCopiedShort(true);
      setTimeout(() => setCopiedShort(false), 2200);
    }
  };

  const handleCopyFull = async () => {
    if (!fullUrl) return;
    const ok = await copyToClipboard(fullUrl, "Full Campaign URL");
    if (ok) {
      setCopiedFull(true);
      setTimeout(() => setCopiedFull(false), 2200);
    }
  };

  // Find orders attributed to this campaign or product
  const attributedOrders = useMemo(() => {
    if (!link) return [];
    return orders.filter((o) => {
      const param = (o.trackingParam || "").toLowerCase();
      const ref = (o.referralSource || "").toLowerCase();
      const camp = (link.campaignName || "").toLowerCase();
      const code = (link.linkCode || "").toLowerCase();

      return (
        param.includes(camp) ||
        param.includes(code) ||
        ref.includes(code) ||
        (link.destinationType === "product" &&
          o.product?.toLowerCase().includes(link.targetProductName?.toLowerCase()))
      );
    });
  }, [orders, link]);

  return {
    link, isLight, handleCopyShort, copiedShort, handleCopyFull, copiedFull, shortUrl,
    attributedOrders,
  };
}
