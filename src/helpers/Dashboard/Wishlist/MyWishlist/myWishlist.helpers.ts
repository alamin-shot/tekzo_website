import type { WishlistItem } from "@/types/props/dashboard";
import { fieldsOf, rec, itemOpt } from "@/lib/json";

// --- Helpers ---
export function formatBDT(amount: unknown) {
  return `৳ ${Number(amount).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
  })}`;
}

export function mapWishlistItem(item: unknown): WishlistItem {
  const it = fieldsOf(item);
  const mrp = it.maxRetailPrice ?? 0;
  const discountType = it.discountType ?? "none";
  const discountAmount = it.discountAmount ?? 0;

  let discountedPrice: unknown = mrp;
  if (discountType === "percent" && Number(discountAmount) > 0) {
    discountedPrice = Number(mrp) - (Number(mrp) * Number(discountAmount)) / 100;
  } else if (discountType === "fixed" && Number(discountAmount) > 0) {
    discountedPrice = Number(mrp) - Number(discountAmount);
  }

  const flatDiscount = Number(mrp) - Number(discountedPrice);

  const variantId =
    it.variant_id ??
    rec(itemOpt(it.variant, 0))?.variant_id ??
    rec(itemOpt(it.variant, 0))?.id ??
    null;

  return {
    id: it.id,
    name: rec(it.product)?.name || "Unknown Product",
    category: rec(it.category)?.name || "",
    brand: rec(it.brand)?.name || "",
    image: rec(it.product)?.image || "",
    price: mrp,
    discountedPrice,
    flatDiscount,
    quantity: it.quantity ?? 1,
    discountType,
    discountAmount,
    variants: it.variant || [],
    variantId,
  };
}
