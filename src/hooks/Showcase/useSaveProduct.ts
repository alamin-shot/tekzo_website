import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { firstVariant } from "@/helpers/Showcase/variants.helpers";
import { apiErrorMessage } from "@/lib/http/apiErrorMessage";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { saveToWishlist } from "@/services/customer/saveToWishlist.service";
import { getProductDetails } from "@/services/storefront/productDetails.service";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

/** The heart: saves to the wishlist. A guest signs in first and comes back to this page. */
export function useSaveProduct(product: ShowcaseProduct) {
  const router = useRouter();
  const pathname = usePathname();
  const isSaved = useShowcaseStore((s) => s.saved.includes(product.slug));
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    if (isSaving || isSaved) return;
    const { say, markSaved } = useShowcaseStore.getState();
    setIsSaving(true);
    try {
      if (!(await getAuthUser())) {
        router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }
      const details = await getProductDetails(product.slug);
      await saveToWishlist(details, firstVariant(details));
      markSaved(product.slug);
      say(`${product.name} is in your wishlist.`);
    } catch (error) {
      console.error("Wishlist error:", error);
      say(apiErrorMessage(error, "We couldn't save this. Please try again."), { tone: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  return { isSaved, isSaving, save };
}
