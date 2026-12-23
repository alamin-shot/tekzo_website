import { useCallback } from "react";
import type { LinkRequest } from "@/types/props/affiliate";
import { rand4, today } from "@/helpers/context/affiliate/affiliate.helpers";
import type { AffiliateLink } from "@/types/affiliate";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseCreateTrackingLinkParams = Pick<ReturnType<typeof useAffiliateData>, "setLinks"> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useCreateTrackingLink({ setLinks, showToast }: UseCreateTrackingLinkParams) {
  // ─── Tracking links ────────────────────────────────────────────────────────
  const createTrackingLink = useCallback(
    async (data: LinkRequest) => {
      const slug = data.customSlug?.trim()
        ? data.customSlug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "")
        : `lnk-${rand4()}`;
      const link: AffiliateLink = {
        id: `LNK-${rand4()}`,
        linkCode: slug,
        title: data.title || (data.destinationType === "product" ? data.targetProductName || "" : "Custom Campaign Link"),
        destinationType: data.destinationType || "general",
        targetPath: data.targetPath || "/",
        targetProductId: data.targetProductId ?? null,
        targetProductName: data.targetProductName || "Store Destination",
        campaignName: data.campaignName || "custom-campaign",
        utmSource: data.utmSource || "affiliate",
        utmMedium: data.utmMedium || "partner",
        createdAt: today(),
        status: "Active",
        totalClicks: 0,
        uniqueVisitors: 0,
        ordersCount: 0,
        totalSales: 0,
        totalCommission: 0,
        conversionRate: "0.00%",
        epc: 0,
        sourcesBreakdown: [
          {
            source: data.utmSource ? data.utmSource.charAt(0).toUpperCase() + data.utmSource.slice(1) : "Direct",
            clicks: 0,
            uniques: 0,
            orders: 0,
            revenue: 0,
            commission: 0,
          },
        ],
        devicesBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        geoBreakdown: [],
      };
      setLinks((prev) => [link, ...prev]);
      showToast(`Tracking link "${link.title}" created successfully!`, "success", "Link Generated");
      return link;
    },
    [setLinks, showToast],
  );

  return { createTrackingLink };
}
