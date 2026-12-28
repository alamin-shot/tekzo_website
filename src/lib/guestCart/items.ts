import { fieldsOf, isRecord, rec, itemOpt } from "@/lib/json";
import type { GuestCartMatch, GuestCartItem } from "@/types/cart";
import type { JsonRecord } from "@/types/json";

/** Same limits as the signed-in cart and checkout: 10 per item, 1 for a pre-owned device. */
export const GUEST_CART_MAX_QUANTITY = 10;

/** A stored quantity clamped to the cart rules (1–10, or exactly 1 for a pre-owned device). */
export function capGuestQuantity(quantity: unknown, preOwnedId: unknown): number {
  if (preOwnedId) return 1;
  return Math.min(GUEST_CART_MAX_QUANTITY, Math.max(1, Number(quantity) || 1));
}

/** `cart.some((item) => item.pre_owned_id === preOwnedId)` (a null entry throws, as before). */
export function hasPreOwnedItem(list: unknown[], preOwnedId: unknown): boolean {
  return list.some((entry) => fieldsOf(entry).pre_owned_id === preOwnedId);
}

/** Product page: replace the matching entry, else append. */
export function replaceGuestItem(list: unknown[], match: GuestCartMatch, item: GuestCartItem): void {
  item.quantity = capGuestQuantity(item.quantity, item.pre_owned_id);
  const index = list.findIndex(match);
  if (index !== -1) {
    list[index] = item;
  } else {
    list.push(item);
  }
}

/** CartModal: `{ ...old, ...item, quantity: old.quantity + quantity }` (capped), else append. */
export function mergeGuestItem(list: unknown[], match: GuestCartMatch, item: GuestCartItem, quantity: number): void {
  const index = list.findIndex(match);
  if (index !== -1) {
    const merged = { ...Object.assign({}, list[index]), ...item };
    list[index] = { ...merged, quantity: capGuestQuantity(Number(fieldsOf(list[index]).quantity) + quantity, merged.pre_owned_id) };
  } else {
    list.push({ ...item, quantity: capGuestQuantity(item.quantity, item.pre_owned_id) });
  }
}

/**
 * Used-device entry points: `cart[i].quantity += quantity`, else append the new item.
 * `build` runs only when nothing matches, as the item literal did.
 */
export function incrementOrAddGuestItem(list: unknown[], match: GuestCartMatch, quantity: number, build: () => GuestCartItem): void {
  const index = list.findIndex(match);
  if (index !== -1) {
    // assigning on a non-object entry threw in strict mode
    const entry = list[index];
    if (!isRecord(entry)) throw new TypeError("Cannot create property 'quantity' on a primitive cart entry");
    entry.quantity = capGuestQuantity(Number(entry.quantity) + quantity, entry.pre_owned_id);
  } else {
    const item = build();
    list.push({ ...item, quantity: capGuestQuantity(item.quantity, item.pre_owned_id) });
  }
}

/** Serialize a checkout cart line back to the stored shape (checkout qty change / delete). */
export function toStorageItem(i: JsonRecord): JsonRecord {
  return {
    slug: i.slug,
    productId: i.productId || i.product_id || 0,
    variantId: i.variantId,
    productVariantId: i.productVariantId || i.product_variant_id || 0,
    quantity: i.quantity,
    ...(i.pre_owned_id ? { pre_owned_id: i.pre_owned_id } : {}),
    productName: i.productName || rec(i.product)?.product_name || "",
    productImage: i.productImage || rec(i.product)?.product_image || rec(itemOpt(rec(i.product)?.images, 0))?.image_path || "",
    variantPrice: i.variantPrice ?? rec(i.variant)?.final_price ?? 0,
    regularPrice: i.regularPrice ?? rec(i.variant)?.final_price ?? 0,
    variantAttr: i.variantAttr || rec(i.variant)?.attribute_value || "",
    bookingAmount: i.bookingAmount ?? rec(i.product)?.booking_amount ?? 0,
    ...(i.is_prebook ? { is_prebook: true } : {}),
    ...(i.variantSku ? { variantSku: i.variantSku } : {}),
    ...(i.productBrand ? { productBrand: i.productBrand } : {}),
    ...(i.productCategory ? { productCategory: i.productCategory } : {}),
    ...(i.maxRetailPrice ? { maxRetailPrice: i.maxRetailPrice } : {}),
    ...(i.giftId
      ? {
          giftId: i.giftId,
          giftProductName: i.giftProductName || "",
          giftProductImage: i.giftProductImage || "",
        }
      : {}),
    ...(i.tekzoCareId
      ? {
          tekzoCareId: i.tekzoCareId,
          tekzoCareAmount: i.tekzoCareAmount,
          tekzoCarePlanName: i.tekzoCarePlanName,
        }
      : {}),
  };
}
