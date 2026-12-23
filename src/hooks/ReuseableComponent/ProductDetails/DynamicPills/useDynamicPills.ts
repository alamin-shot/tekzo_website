import { rec, itemAt } from "@/lib/json";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { addWishlistItem } from "@/services/customer/wishlist.service";
import { pushDataLayer } from "@/tracking/dataLayer";
import { fireWishlistAdded } from "@/context/CounterContext";

interface UseDynamicPillsParams {
  productDetails: unknown;
  externalActiveTab: string | undefined;
  setExternalActiveTab: ((tab: string) => void) | undefined;
}

export function useDynamicPills({ productDetails, externalActiveTab, setExternalActiveTab }: UseDynamicPillsParams) {
  const pd = rec(productDetails);
  const [internalActiveTab, setInternalActiveTab] = useState("specifications");
  const activeTab = externalActiveTab !== undefined ? externalActiveTab : internalActiveTab;
  const setActiveTab = setExternalActiveTab || setInternalActiveTab;
  const [wishlistAdding, setWishlistAdding] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const router = useRouter();

  const handleWishlist = async () => {
    if (wishlistAdding || wishlistAdded) return;
    const user = await getAuthUser();
    if (!user) {
      router.push("/login");
      return;
    }
    if (!rec(rec(pd?.variants)?.[0])?.id) return;

    setWishlistAdding(true);
    try {
      const variant = rec(itemAt(pd?.variants, 0));
      await addWishlistItem({
        variant_id: variant?.id,
        quantity: 1,
      });
      pushDataLayer({
        event: "add_to_wishlist",
        ecommerce: {
          currency: "BDT",
          value: variant?.regular_price || 0,
          items: [
            {
              item_id: variant?.id,
              item_name: pd?.product_name,
              item_brand: rec(pd?.brand)?.name,
              item_category: rec(pd?.category)?.name,
              quantity: 1,
              price: variant?.regular_price || 0,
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

  const tabs = [
    { id: "specifications", label: "Specifications" },
    { id: "description", label: "Description" },
    { id: "reviews", label: "Reviews" },
    { id: "keyFeatures", label: "Key Features" },
  ];

  return { pd, tabs, activeTab, setActiveTab, handleWishlist, wishlistAdding, wishlistAdded };
}
