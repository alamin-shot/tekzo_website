import type { PromotedPreview } from "@/types/props/affiliate";
import type { useProductSearchPromoterGetProductImage } from "@/Components/Affiliate/Tracking/ProductSearchPromoter/hooks/useProductSearchPromoterGetProductImage";

type UseProductSearchPromoterSocialShareParams = Pick<ReturnType<typeof useProductSearchPromoterGetProductImage>, "masterCode"> & {
  promotedProduct: PromotedPreview | null;
};

export function useProductSearchPromoterSocialShare({ promotedProduct, masterCode }: UseProductSearchPromoterSocialShareParams) {
  const handleSocialShare = (platform: string) => {
    if (!promotedProduct) return;
    const url = encodeURIComponent(promotedProduct.directUrl);
    const text = encodeURIComponent(
      `Check out ${promotedProduct.name} at Tekzo Tech Bangladesh! Use referral: ${masterCode}`
    );

    if (platform === "whatsapp") {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=${url}&text=${text}`, "_blank");
    }
  };

  return { handleSocialShare };
}
