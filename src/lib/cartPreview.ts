// Mini-cart preview for the floating cart bubble (FloatingCart).
// Reads the same sources as the rest of the site — no new backend calls:
// - signed in: GET /customer/carts (as the My Bag page does)
// - guest: localStorage["cart"] (lib/guestCart)
import type { CartPreviewItem } from "@/types/cart";
import clientFetchAPI from "@/utils/clientFetchAPI";
import hasAuthCookie from "@/utils/hasAuthCookie";
import { fieldsOf, isList, rec } from "@/lib/json";
import { readGuestCart, readGuestCartList, writeGuestCart } from "@/lib/guestCart";
import { mediaSrc } from "@/lib/media";

const num = (v: unknown): number | null => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

// Same discount rule as the My Bag page's mapCartItem.
function serverItem(item: unknown, i: number): CartPreviewItem {
  const it = fieldsOf(item);
  const mrp = Number(it.maxRetailPrice ?? 0);
  const amount = Number(it.discountAmount ?? 0);
  let price = mrp;
  if (it.discountType === "percent" && amount > 0) price = mrp - (mrp * amount) / 100;
  else if (it.discountType === "fixed" && amount > 0) price = mrp - amount;
  return {
    key: String(it.id ?? i),
    serverId: it.id === undefined || it.id === null ? undefined : String(it.id),
    name: String(rec(it.product)?.name || "Product"),
    image: mediaSrc(rec(it.product)?.image),
    quantity: Number(it.quantity ?? 1) || 1,
    price: num(price),
  };
}

// "iphone-13-pro-max" → "Iphone 13 Pro Max" (older guest rows saved no name)
const fromSlug = (slug: unknown): string =>
  typeof slug === "string" && slug && !/^\d+$/.test(slug) ? slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "";

const guestKey = (item: unknown, i: number): string => {
  const it = fieldsOf(item);
  return `${String(it.productId ?? "")}-${String(it.variantId ?? it.pre_owned_id ?? i)}`;
};

function guestItem(item: unknown, i: number): CartPreviewItem {
  const it = fieldsOf(item);
  return {
    key: guestKey(item, i),
    name: String(it.productName || fromSlug(it.slug) || "Product"),
    image: mediaSrc(it.productImage),
    quantity: Number(it.quantity ?? 1) || 1,
    price: num(it.variantPrice),
  };
}

export async function loadCartPreview(): Promise<CartPreviewItem[]> {
  if (!hasAuthCookie()) {
    try {
      const cart = readGuestCart();
      return isList(cart) ? cart.map(guestItem) : [];
    } catch {
      return [];
    }
  }
  try {
    const res = await clientFetchAPI("/customer/carts", "GET");
    const items = rec(rec(res)?.data)?.cartItems;
    return isList(items) ? items.map(serverItem) : [];
  } catch {
    return [];
  }
}

/**
 * Remove one row, the same way the rest of the site does:
 * signed in → DELETE /customer/carts/{id} (My Bag page); guest → drop it from
 * localStorage["cart"] (checkout page). The caller fires fireCartRemoved().
 */
export async function removeCartPreviewItem(item: CartPreviewItem): Promise<void> {
  if (item.serverId !== undefined) {
    await clientFetchAPI(`/customer/carts/${item.serverId}`, "DELETE");
    return;
  }
  const list = readGuestCartList("filter");
  writeGuestCart(list.filter((entry, i) => guestKey(entry, i) !== item.key));
}
