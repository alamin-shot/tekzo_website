import { useSyncExternalStore, useState } from "react";
import { subscribeToNothing } from "@/helpers/ReuseableComponent/ProductDetails/ShareDetails/shareDetails.helpers";
import { useRouter } from "next/navigation";
import { requireString, rec } from "@/lib/json";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { addWishlistItem } from "@/services/customer/wishlist.service";
import { pushDataLayer } from "@/tracking/dataLayer";
import { fireWishlistAdded } from "@/context/CounterContext";
import { useShowcaseStore } from "@/stores/showcase.store";
import type { UseShareDetailsParams } from "@/types/hooks/ReuseableComponent/ProductDetails/ShareDetails/useShareDetails.types";

export function useShareDetails({ supportPhone, selectedVariant, quantity }: UseShareDetailsParams) {
  // "" on the server and during hydration, then the page's own URL.
  const currentUrl = useSyncExternalStore(subscribeToNothing, () => window.location.href, () => "");
  const [wishlistAdding, setWishlistAdding] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const router = useRouter();

  const rawNumber = supportPhone || "";
  const cleanPhoneNumber = requireString(rawNumber).replace(/\D/g, "");
  const msg = "Hello! I want to know more about this product.";
  const whatsappMsg = `${currentUrl}\n\n${msg}`;
  const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodeURIComponent(whatsappMsg)}`;

  // Facebook Messenger URL for tekzobd page
  const facebookPageId = "tekzobd"; // Facebook page username
  const messengerMsg = `${currentUrl}\n\n${msg}`;
  const messengerUrl = `https://m.me/${facebookPageId}?text=${encodeURIComponent(messengerMsg)}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Product Inquiry", url: currentUrl });
      } catch (err) {
        throw err;
      }
    } else {
      const { say } = useShowcaseStore.getState();
      await navigator.clipboard.writeText(currentUrl).then(() => say("Link copied."), () => say("We couldn't copy the link. Please copy it from the address bar.", { tone: "error" }));
    }
  };

  const handleWishlist = async () => {
    if (wishlistAdding || wishlistAdded) return;

    const user = await getAuthUser();
    if (!user) {
      router.push("/login");
      return;
    }

    const variant = rec(selectedVariant);
    if (!variant?.id) return;

    setWishlistAdding(true);
    try {
      await addWishlistItem({
        variant_id: variant.id,
        quantity,
      });

      pushDataLayer({
        event: "add_to_wishlist",
        ecommerce: {
          currency: "BDT",
          value: variant?.regular_price || 0,
          items: [
            {
              item_id: variant?.id,
              item_name: variant?.product_name,
              item_brand: rec(variant?.brand)?.name,
              item_category: rec(variant?.category)?.name,
              quantity: quantity,
              price: variant?.regular_price || 0,
            },
          ],
        },
      });

      setWishlistAdded(true);
      fireWishlistAdded();
      setTimeout(() => {
        router.push("/dashboard/wishlist");
      }, 600);
    } catch (err) {
      console.error("Wishlist error:", err);
    } finally {
      setWishlistAdding(false);
    }
  };

  // Removed background, shadow, and fixed dimensions for a "raw image" look
  const iconStyle =
    "transition-transform duration-300 group-hover:-translate-y-0.5 shrink-0 flex items-center justify-center";
  const btnBase =
    "group flex items-center justify-center gap-1.5 sm:gap-2 lg:gap-1.5 xl:gap-2 2xl:gap-2.5 px-2.5 py-1.5 sm:px-3 sm:py-2 lg:px-2.5 lg:py-2 xl:px-3 xl:py-2 2xl:px-4 2xl:py-3 rounded-xl lg:rounded-2xl text-[8px] sm:text-[8.5px] lg:text-[9px] xl:text-[9.5px] 2xl:text-[10.5px] font-semibold uppercase tracking-wider text-white shadow-sm cursor-pointer select-none transition-all duration-200 hover:opacity-95 whitespace-nowrap";
  const imgClass = "w-6 lg:w-7 xl:w-8 2xl:w-10 aspect-square object-contain";

  return { whatsappUrl, btnBase, iconStyle, imgClass, messengerUrl, handleShare };
}
