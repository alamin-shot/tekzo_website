import { useRouter } from "next/navigation";
import { useAffiliate } from "@/context/AffiliateContext";
import { useState, useMemo } from "react";

interface UseProductPromotionAnalyticsStateParams {
  productId: string;
}

export function useProductPromotionAnalyticsState({ productId }: UseProductPromotionAnalyticsStateParams) {
  const router = useRouter();

  const {
    promotedProducts,
    getPromotedProductById,
    toggleProductPromotionStatus,
    deletePromotedProduct,
    orders,
    tracking,
    copyToClipboard,
    theme,
  } = useAffiliate();

  const isLight = theme === "light";

  const [copiedDirect, setCopiedDirect] = useState(false);
  const [copiedShort, setCopiedShort] = useState(false);

  // Retrieve promoted product record
  const product = useMemo(() => {
    if (!productId) return null;
    return getPromotedProductById(productId);
  }, [productId, getPromotedProductById]);

  // Derived URLs
  const baseUrl = "https://www.tekzo.com.bd";
  const masterCode = tracking?.masterCode || "AFF-K8X29";
  const slug = product?.productSlug || `product-${productId}`;
  const directUrl =
    product?.affiliateLink || `${baseUrl}/product/${slug}?ref=${masterCode}`;
  const shortUrl = product?.shortUrl || `${baseUrl}/go/${slug}`;

  return {
    copyToClipboard, directUrl, setCopiedDirect, shortUrl, setCopiedShort, product, orders,
    slug, isLight, toggleProductPromotionStatus, masterCode, copiedDirect, copiedShort,
  };
}
