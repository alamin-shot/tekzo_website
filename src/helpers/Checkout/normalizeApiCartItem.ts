import type { JsonRecord } from "@/types/json";
import { fieldsOf,rec,isList,itemOpt,lengthStrict } from "@/lib/json";

// toStorageItem (cart line → stored guest item) lives in lib/guestCart.

export function normalizeApiCartItem(item: unknown): JsonRecord {
  const it = fieldsOf(item);
  const quantity = it.quantity ?? 1;
  const total = it.total ?? 0;

  // Try multiple ways to get the unit price
  let unitPrice: unknown = 0;

  if (total && quantity) {
    unitPrice = Number(total) / Number(quantity);
  } else if (it.price) {
    unitPrice = it.price;
  } else if (it.final_price) {
    unitPrice = it.final_price;
  } else if (rec(it.variant)?.final_price) {
    unitPrice = fieldsOf(it.variant).final_price;
  } else if (rec(it.variant)?.price) {
    unitPrice = fieldsOf(it.variant).price;
  } else if (rec(it.product)?.regular_price) {
    unitPrice = fieldsOf(it.product).regular_price;
  } else if (rec(it.product)?.final_price) {
    unitPrice = fieldsOf(it.product).final_price;
  } else if (rec(it.product)?.price) {
    unitPrice = fieldsOf(it.product).price;
  }

  const variantItems = isList(it.variant) ? it.variant : [];
  const attributeValue = variantItems
    .map((v) => fieldsOf(v).value)
    .filter(Boolean)
    .join(" | ");
  // API returns variant_id (not product_variant_id) as the actual product variant ID
  const variantId = rec(variantItems[0])?.variant_id;

  // `item.product || {}` (spread as-is below; read through rec())
  const productRaw = it.product || {};
  const product = rec(productRaw);
  const productImage = product?.image || product?.image_path || rec(itemOpt(product?.images, 0))?.image_path || product?.product_image || "";
  const productName = product?.product_name || product?.name || "Unknown Product";

  const giftProduct = it.giftProduct || null;
  const productCare = it.productCare || null;

  const giftFields = giftProduct
    ? {
        giftId: String(rec(giftProduct)?.id),
        giftProductName: rec(giftProduct)?.product_name || "",
        giftProductImage: rec(giftProduct)?.product_image || "",
      }
    : {};

  // productCare.value is a percentage of maxRetailPrice (e.g. "5.00" = 5%)
  const careFields = productCare
    ? {
        tekzoCareId: String(rec(productCare)?.id),
        tekzoCarePlanName: rec(productCare)?.name || "",
        tekzoCareAmount: it.maxRetailPrice ? Math.round((Number(it.maxRetailPrice) * parseFloat(String(rec(productCare)?.value || "0"))) / 100) : 0,
      }
    : {};

  // API uses camelCase — bookingAmount may come as item.bookingAmount
  const bookingAmount = it.bookingAmount || it.booking_amount || product?.booking_amount || 0;

  return {
    ...it,
    variantId,
    quantity,
    ...(it.isPreOwned ? { pre_owned_id: it.id } : {}),
    bookingAmount,
    ...giftFields,
    ...careFields,
    product: {
      ...Object.assign({}, productRaw),
      product_name: productName,
      product_image: productImage,
      booking_amount: bookingAmount,
      images: product?.images && Number(lengthStrict(product.images)) > 0 ? product.images : productImage ? [{ image_path: productImage }] : [],
    },
    variant: {
      id: variantId,
      attribute_value: attributeValue || rec(it.variant)?.attribute_value || "",
      final_price: unitPrice,
      sku: rec(variantItems[0])?.sku || rec(it.variant)?.sku || it.sku || "",
    },
  };
}
