import { promotedProductLink } from "@/helpers/context/affiliate/promotedProductLink";
import { useCallback } from "react";
import type { PromotableProduct } from "@/types/props/affiliate";
import { sameId, rand4, shortDate, today } from "@/helpers/context/affiliate/affiliate.helpers";
import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { useAffiliateData } from "@/hooks/context/affiliate/useAffiliateData";
import type { useAffiliateToasts } from "@/hooks/context/affiliate/useAffiliateToasts";

type UseAddPromotedProductParams = Pick<
  ReturnType<typeof useAffiliateData>,
  | "promotedProducts" | "tracking" | "setPromotedProducts" | "setLinks"
> & Pick<ReturnType<typeof useAffiliateToasts>, "showToast">;

export function useAddPromotedProduct({ promotedProducts, showToast, tracking, setPromotedProducts, setLinks }: UseAddPromotedProductParams) {
  // ─── Promoted products ─────────────────────────────────────────────────────
  const addPromotedProduct = useCallback(
    (product: PromotableProduct | null | undefined) => {
      if (!product) return null;
      const slug = product.slug || product.productSlug || `product-${product.id}`;
      const name = product.name || product.product_name || product.productName || "Selected Product";
      const price = Number(product.price || product.final_price || 0);
      const regularPrice = Number(product.regularPrice || product.regular_price || price);
      const pickName = (v: PromotableProduct["category"]) => (typeof v === "string" ? v : v?.name);
      const category = pickName(product.category) || "Gadgets";
      const brand = pickName(product.brand) || "Tekzo";
      const image =
        product.image || product.product_image || product.productImage || product.thumbnail || "/about-section-features/affiliate.webp";
      const baseUrl = "https://www.tekzo.com.bd";

      const running = promotedProducts.find(
        (p) => (sameId(p.productSlug, slug) || String(p.productId) === String(product.id)) && p.status === "Running",
      );
      if (running) {
        showToast(`"${running.productName}" is already actively running in tracking.`, "error", "Already Running");
        return null;
      }

      const zeroSource = (source: string) => ({ source, clicks: 0, uniques: 0, purchases: 0, commission: 0, conversionRate: "0.00%" });
      const promo: AffiliatePromotedProduct = {
        id: `PROMO-${Math.floor(100 + Math.random() * 900)}`,
        productId: Number(product.id) || rand4(),
        productName: name,
        productSlug: slug,
        productImage: image,
        category,
        brand,
        price,
        regularPrice,
        discountAmount: regularPrice > price ? regularPrice - price : 0,
        commissionRate: 8,
        addedDate: shortDate(),
        status: "Running",
        affiliateLink: `${baseUrl}/product/${slug}?ref=${tracking.masterCode}`,
        shortUrl: `${baseUrl}/go/${slug}`,
        linkCode: slug,
        totalClicks: 0,
        uniqueVisitors: 0,
        totalPurchases: 0,
        totalCommission: 0,
        grossRevenue: 0,
        conversionRate: "0.00%",
        epc: 0,
        sourcesBreakdown: ["YouTube", "Facebook", "Instagram", "Google", "Direct"].map(zeroSource),
        devicesBreakdown: { mobile: 0, desktop: 0, tablet: 0 },
        geoBreakdown: [],
      };

      setPromotedProducts((prev) => [promo, ...prev]);
      setLinks((prev) =>
        prev.some((l) => l.linkCode === slug)
          ? prev
          : [
              promotedProductLink({ slug, name, productId: promo.productId }),
              ...prev,
            ],
      );
      showToast(`"${name}" added to your tracking promotions list!`, "success", "Product Added");
      return promo;
    },
    [promotedProducts, tracking.masterCode, setPromotedProducts, setLinks, showToast],
  );

  return { addPromotedProduct };
}
