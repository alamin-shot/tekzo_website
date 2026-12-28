import { fireCartAdded } from "@/context/CounterContext";
import { addToCartEvent, cartRequestBody, guestCartLine } from "@/helpers/cartLine";
import { fieldsOf } from "@/lib/json";
import { mergeGuestItem, readGuestCartList, writeGuestCart } from "@/lib/guestCart";
import { addCartItem } from "@/services/customer/cart.service";
import { getAuthUser } from "@/services/customer/getAuthUser";
import { pushDataLayer } from "@/tracking/dataLayer";
import type { CartLine } from "@/types/cartLine";

/**
 * Adds a variant to the cart: the account's cart when signed in, this browser's
 * when not. Every "Add to cart" and "Buy now" outside the product page uses it,
 * so each one is tracked and updates the cart count. Throws when adding fails.
 */
export async function addVariantToCart(line: CartLine): Promise<void> {
  if (await getAuthUser()) {
    await addCartItem(cartRequestBody(line));
  } else {
    const cart = readGuestCartList("findIndex");
    const { id } = fieldsOf(line.variant);
    mergeGuestItem(cart, (item) => fieldsOf(item).variantId === id, guestCartLine(line), line.quantity);
    writeGuestCart(cart);
  }
  pushDataLayer(addToCartEvent(line));
  fireCartAdded();
}
