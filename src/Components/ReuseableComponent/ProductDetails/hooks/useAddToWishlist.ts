import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { pushDataLayer } from "@/tracking/dataLayer";
import { rec } from "@/lib/json";
import { fireWishlistAdded } from "@/context/CounterContext";
import type { useProductPurchaseState } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductPurchaseState";
import type { JsonRecord } from "@/types/json";

interface UseAddToWishlistParams {
  productPurchaseState: ReturnType<typeof useProductPurchaseState>;
  sv: JsonRecord | undefined;
  pd: JsonRecord | undefined;
}

export function useAddToWishlist({ productPurchaseState, sv, pd }: UseAddToWishlistParams) {
  const { wishlistAdding, wishlistAdded, router, setWishlistAdding, quantity, setWishlistAdded } = productPurchaseState;

  const handleWishlist = async () => {
    if (wishlistAdding || wishlistAdded) return;
    const user = await getAuthUser();
    if (!user) {
      router.push("/login");
      return;
    }
    if (!sv?.id) return;
    setWishlistAdding(true);
    try {
      await clientFetchAPI("/customer/wishlists", "POST", {
        variant_id: sv.id,
        quantity,
      });
      pushDataLayer({
        event: "add_to_wishlist",
        ecommerce: {
          currency: "BDT",
          value: sv?.regular_price || 0,
          items: [
            {
              item_id: sv?.id,
              item_name: pd?.product_name,
              item_brand: rec(pd?.brand)?.name,
              item_category: rec(pd?.category)?.name,
              quantity: quantity,
              price: sv?.regular_price || 0,
            },
          ],
        },
      });
      setWishlistAdded(true);
      fireWishlistAdded();
    } catch (err) {
      console.error("Wishlist error:", err);
    } finally {
      setWishlistAdding(false);
    }
  };

  return { handleWishlist };
}
