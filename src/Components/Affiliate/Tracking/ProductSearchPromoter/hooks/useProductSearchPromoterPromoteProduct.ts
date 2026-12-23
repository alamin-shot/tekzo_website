import type { PromoterResult, PromotedPreview } from "@/types/props/affiliate";
import type { useProductSearchPromoterGetProductImage } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterGetProductImage";
import type { useProductSearchPromoterState } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterState";
import type { AffiliatePromotedProduct } from "@/types/affiliate";

type UseProductSearchPromoterPromoteProductParams = Pick<
  ReturnType<typeof useProductSearchPromoterGetProductImage>,
  | "baseUrl" | "masterCode" | "getProductImage"
> & {
  productSearchPromoterState: ReturnType<typeof useProductSearchPromoterState>;
  onProductAdded: ((product: AffiliatePromotedProduct | PromotedPreview) => void) | null;
  promotedProduct: PromotedPreview | null;
};

export function useProductSearchPromoterPromoteProduct({
  productSearchPromoterState, baseUrl, masterCode, getProductImage, onProductAdded,
  promotedProduct,
}: UseProductSearchPromoterPromoteProductParams) {
  const {
    setPromotedProduct, setIsOpen, addPromotedProduct, copyToClipboard, setCopiedDirectUrl,
    setCopiedShortUrl,
  } = productSearchPromoterState;

  // Handle "Add" / "Promote" action
  const handlePromoteProduct = async (product: PromoterResult) => {
    const slug = product.slug || `product-${product.id}`;
    const name = product.product_name || product.name || "Gadget Product";
    const price = product.final_price || product.price || 0;

    const directUrl = `${baseUrl}/product/${slug}?ref=${masterCode}`;
    const shortUrl = `${baseUrl}/go/${slug}`;

    const promoData: PromotedPreview = {
      id: product.id,
      slug,
      name,
      price,
      image: getProductImage(product),
      category: product.category || "Gadgets",
      brand: product.brand || "Tekzo",
      directUrl,
      shortUrl,
    };

    setPromotedProduct(promoData);
    setIsOpen(false);

    let addedPromo = null;
    if (addPromotedProduct) {
      addedPromo = addPromotedProduct({
        id: product.id,
        slug,
        name,
        price,
        regularPrice: product.regular_price || price,
        image: getProductImage(product),
        category: product.category || "Gadgets",
        brand: product.brand || "Tekzo",
      });
    }

    if (onProductAdded) {
      onProductAdded(addedPromo || promoData);
    }
  };

  const handleCopyDirect = async () => {
    if (!promotedProduct) return;
    const ok = await copyToClipboard(
      promotedProduct.directUrl,
      "Product Referral Link"
    );
    if (ok) {
      setCopiedDirectUrl(true);
      setTimeout(() => setCopiedDirectUrl(false), 2200);
    }
  };

  const handleCopyShort = async () => {
    if (!promotedProduct) return;
    const ok = await copyToClipboard(
      promotedProduct.shortUrl,
      "Short Redirect Link"
    );
    if (ok) {
      setCopiedShortUrl(true);
      setTimeout(() => setCopiedShortUrl(false), 2200);
    }
  };

  return { handlePromoteProduct, handleCopyDirect, handleCopyShort };
}
