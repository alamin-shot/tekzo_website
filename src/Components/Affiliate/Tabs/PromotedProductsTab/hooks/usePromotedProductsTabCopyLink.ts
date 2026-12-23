import type { AffiliatePromotedProduct } from "@/types/affiliate";
import type { usePromotedProductsTabState } from "@/Components/Affiliate/Tabs/PromotedProductsTab/hooks/usePromotedProductsTabState";

type UsePromotedProductsTabCopyLinkParams = Pick<
  ReturnType<typeof usePromotedProductsTabState>,
  | "copyToClipboard" | "setCopiedId"
>;

export function usePromotedProductsTabCopyLink({ copyToClipboard, setCopiedId }: UsePromotedProductsTabCopyLinkParams) {
  // Quick Copy Helper
  const handleCopyLink = async (product: AffiliatePromotedProduct) => {
    const url =
      product.shortUrl ||
      `https://www.tekzo.com.bd/go/${product.productSlug || product.linkCode}`;
    const ok = await copyToClipboard(
      url,
      `Affiliate link for ${product.productName}`
    );
    if (ok) {
      setCopiedId(product.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getProductImage = (p: AffiliatePromotedProduct) => {
    return (
      p?.productImage ||
      "/about-section-features/affiliate.webp"
    );
  };

  return { getProductImage, handleCopyLink };
}
