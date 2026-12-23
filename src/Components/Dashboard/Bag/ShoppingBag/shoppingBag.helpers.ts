import type { BagItem } from "@/types/props/dashboard";
import { fieldsOf, rec } from "@/lib/json";

// --- Helpers ---
export function formatBDT(amount: unknown) {
  return `৳${Number(amount).toLocaleString("en-BD", { minimumFractionDigits: 2 })}`;
}

export function mapCartItem(item: unknown): BagItem {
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
    selected: it.isSelect === true || it.isSelect === 1,
    discountType,
    isPreOwned: it.isPreOwned,
    discountAmount,
    total: it.total ?? Number(discountedPrice) * Number(it.quantity ?? 1),
    variants: it.variant || [],
    giftProduct: it.giftProduct || null,
    productCare: it.productCare || null,
  };
}
