import { rand4, today } from "@/helpers/context/affiliate/affiliate.helpers";
import type { AffiliateLink, AffiliatePromotedProduct } from "@/types/affiliate";

interface PromotedProductLinkParams {
  slug: string;
  name: string;
  productId: AffiliatePromotedProduct["productId"];
}

/** The tracking link created together with a newly promoted product. */
export const promotedProductLink = ({ slug, name, productId }: PromotedProductLinkParams): AffiliateLink => ({
    id: `LNK-${rand4()}`,
    linkCode: slug,
    title: `${name} (Promoted Product)`,
    destinationType: "product",
    targetPath: `/product/${slug}`,
    targetProductId: productId,
    targetProductName: name,
    campaignName: "promoted-product",
    utmSource: "affiliate",
    utmMedium: "product-page",
    createdAt: today(),
    status: "Active",
    totalClicks: 0,
    uniqueVisitors: 0,
    ordersCount: 0,
    totalSales: 0,
    totalCommission: 0,
    conversionRate: "0.00%",
    epc: 0,
    sourcesBreakdown: [],
    devicesBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
    geoBreakdown: [],
  });
