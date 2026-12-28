import { fieldsOf, itemOpt, rec } from "@/lib/json";
import type { GuestCartItem } from "@/types/cart";
import type { CartLine } from "@/types/cartLine";
import type { AddToCartEvent } from "@/types/tracking";

/** Pre-booking can be switched on for a product or for one of its variants. */
const isPrebookLine = ({ product, variant }: CartLine): boolean => Boolean(rec(variant)?.is_prebook || rec(product)?.is_prebook);

/** Body of `POST /customer/carts`: the fields the product page sends. */
export function cartRequestBody(line: CartLine): Record<string, unknown> {
  const { product, variant, quantity } = line;
  const pd = rec(product);
  const isPrebook = isPrebookLine(line);
  return {
    variant_id: fieldsOf(variant).id,
    quantity,
    ...(isPrebook || pd?.booking_amount ? { booking_amount: pd?.booking_amount || 0 } : {}),
    ...(pd?.purchase_point ? { purchase_point: pd.purchase_point } : {}),
    ...(isPrebook ? { is_prebook: true } : {}),
  };
}

function offerPriceOf(variant: Record<string, unknown>): unknown {
  if (variant.final_price) return variant.final_price;
  const [regular, discount] = [Number(variant.regular_price || 0), Number(variant.discount_amount || 0)];
  return (discount > 0 ? Math.max(0, regular - discount) : variant.regular_price) || 0;
}

/** The line a guest keeps in localStorage["cart"] until checkout. */
export function guestCartLine(line: CartLine): GuestCartItem {
  const { product, variant, quantity } = line;
  const [pd, v] = [fieldsOf(product), fieldsOf(variant)];
  return {
    slug: pd.slug,
    productId: pd.id,
    variantId: v.id,
    quantity,
    productName: pd.product_name,
    productImage: rec(v.attribute)?.image || pd.product_image || rec(itemOpt(pd.images, 0))?.image_path || "",
    variantPrice: offerPriceOf(v),
    regularPrice: v.regular_price || 0,
    maxRetailPrice: pd.max_retail_price || pd.regular_price || v.regular_price || 0,
    variantAttr: v.attribute_value || "",
    variantSku: v.sku || "",
    productBrand: rec(pd.brand)?.name || "",
    productCategory: rec(pd.category)?.name || "",
    bookingAmount: pd.booking_amount || 0,
    ...(isPrebookLine(line) ? { is_prebook: true } : {}),
  };
}

export function addToCartEvent(line: CartLine): AddToCartEvent {
  const { product, variant, quantity } = line;
  const [pd, v] = [rec(product), rec(variant)];
  const price = isPrebookLine(line) ? pd?.booking_amount || 0 : v?.regular_price || 0;
  return {
    event: "add_to_cart",
    ecommerce: {
      currency: "BDT",
      value: price,
      items: [
        {
          item_id: pd?.id,
          item_name: pd?.product_name,
          item_brand: rec(pd?.brand)?.name,
          item_category: rec(pd?.category)?.name,
          item_sku: v?.sku,
          item_variant: v?.attribute_value ? String(v.attribute_value).split(",").join("/") : "",
          quantity,
          price,
        },
      ],
    },
  };
}
