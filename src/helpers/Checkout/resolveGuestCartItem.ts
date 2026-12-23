import type { JsonRecord } from "@/types/json";
import { fieldsOf,rec,isList,lengthOpt,mapList,mapOpt,findList } from "@/lib/json";
import { fetchPreOwnedProductsResponse, fetchProductResponse } from "@/services/storefront/public.service";

export const resolveGuestCartItem = async (entry: unknown): Promise<JsonRecord | null> => {
  // a null entry threw on `item.pre_owned_id`, as fieldsOf() does
  const item = fieldsOf(entry);
  // Use cached product data when available (set by ProductDetails saveToLocalCart)
  // Skip fast path for pre-owned items without a valid product_id (old localStorage format)
  // so they fall through to the API fetch and get correct product_id / product_variant_id.
  const hasValidPreOwnedIds = !item.pre_owned_id || (item.productId && item.productVariantId);
  if (item.productName && item.variantPrice !== undefined && hasValidPreOwnedIds) {
    return {
      ...item,
      // Expose for coupon validation (handleApplyCoupon uses item.product_id)
      product_id: item.productId || 0,
      product_variant_id: item.productVariantId || 0,
      product: {
        product_name: item.productName,
        product_image: item.productImage || "",
        final_price: item.variantPrice,
        regular_price: item.regularPrice || item.variantPrice,
        booking_amount: item.bookingAmount || 0,
        images: item.productImage ? [{ image_path: item.productImage }] : [],
        brand: { name: item.productBrand || "" },
        category: { name: item.productCategory || "" },
      },
      variant: {
        // For pre-owned: use product_variant_id (not the pre-owned id)
        id: item.productVariantId || item.variantId,
        attribute_value: item.variantAttr || "",
        final_price: item.variantPrice,
        sku: item.variantSku || "",
      },
    };
  }

  // Fallback: fetch from API (for older cart items without cached data)
  try {
    let res = await fetchPreOwnedProductsResponse(String(item.slug));
    if (res.ok) {
      const result: unknown = await res.json();
      const preOwneds = rec(fieldsOf(result).data)?.preOwneds;
      if (isList(preOwneds)) {
        const product = rec(preOwneds.find((p) => String(fieldsOf(p).id) === String(item.variantId)));
        if (product) {
          return {
            ...item,
            id: product.id,
            slug: product.slug,
            product_id: product.product_id,
            product_variant_id: product.product_variant_id,
            price: product.regular_price || product.final_price,
            product: {
              product_name: product.product_name,
              regular_price: product.regular_price,
              final_price: product.final_price,
              product_image: product.product_image,
              images:
                Number(lengthOpt(product.images)) > 0
                  ? mapList(product.images, (img) => ({
                      image_path: fieldsOf(img).image || fieldsOf(img).image_path,
                    }))
                  : product.product_image
                    ? [{ image_path: product.product_image }]
                    : [],
              booking_amount: 0,
            },
            variant: {
              id: product.product_variant_id,
              product_id: product.product_id,
              attribute_value: mapOpt(product.attributes, (a) => fieldsOf(a).value)?.join(" | ") || "",
              final_price: product.regular_price || product.final_price || 0,
            },
          };
        }
      }
    }

    res = await fetchProductResponse(String(item.slug));
    if (!res.ok) return null;

    const result: unknown = await res.json();
    const variants = rec(fieldsOf(result).data)?.variants;
    return {
      ...item,
      product: fieldsOf(result).data,
      variant: variants === null || variants === undefined ? undefined : findList(variants, (v) => String(fieldsOf(v).id) === String(item.variantId)),
    };
  } catch (error) {
    console.error(`Error fetching product ${String(item.slug)}:`, error);
    return null;
  }
};
