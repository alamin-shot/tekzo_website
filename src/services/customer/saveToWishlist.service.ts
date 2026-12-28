import { fireWishlistAdded } from "@/context/CounterContext";
import { rec } from "@/lib/json";
import { addWishlistItem } from "@/services/customer/wishlist.service";
import { pushDataLayer } from "@/tracking/dataLayer";

/** Saves one variant to the signed-in customer's wishlist, with the same event as the product page. */
export async function saveToWishlist(product: unknown, variant: unknown): Promise<void> {
  const [pd, sv] = [rec(product), rec(variant)];
  if (!sv?.id) throw new Error("This product has no variant to save");
  await addWishlistItem({ variant_id: sv.id, quantity: 1 });
  const price = sv.regular_price || 0;
  pushDataLayer({
    event: "add_to_wishlist",
    ecommerce: {
      currency: "BDT",
      value: price,
      items: [{ item_id: sv.id, item_name: pd?.product_name, item_brand: rec(pd?.brand)?.name, item_category: rec(pd?.category)?.name, quantity: 1, price }],
    },
  });
  fireWishlistAdded();
}
