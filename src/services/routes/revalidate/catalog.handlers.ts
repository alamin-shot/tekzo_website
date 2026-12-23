import { revalidatePath, revalidateTag } from "next/cache";
import { revalidateCatalog } from "@/services/routes/revalidate/route.helpers";
import type { RevalidateHandler } from "@/services/routes/revalidate/route.types";

/** Coupons and gifts change prices and badges wherever products are listed. */
const revalidatePromotions: RevalidateHandler = () => {
  revalidateTag("offers", "max");
  revalidateTag("shops", "max");
  revalidateTag("brands", "max");
  revalidateTag("categories", "max");
  revalidateTag("featured-products", "max");
  revalidateTag("products", "max");
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/brands");
  revalidatePath("/categories");
  revalidatePath("/flash-sale");
};

export const catalogHandlers: Record<string, RevalidateHandler> = {
  brand: (slug) => {
    // brand logo / banners are embedded in every product of the brand
    revalidateCatalog();
    if (slug) revalidateTag(`brand-${slug}`, "max");
    revalidatePath("/brands");
    if (slug) revalidatePath(`/brands/${slug}`);
  },

  category: (slug) => {
    // category name / breadcrumbs are embedded in its products
    revalidateCatalog();
    if (slug) revalidateTag(`category-${slug}`, "max");
    revalidatePath("/categories");
    if (slug) revalidatePath(`/categories/${slug}`);
  },

  product: (slug) => {
    // product images / price appear in every listing that shows the product
    revalidateCatalog();
    if (slug) {
      revalidateTag(`product-${slug}`, "max");
      revalidatePath(`/product/${slug}`);
    }
  },

  review: (slug) => {
    if (slug) {
      revalidateTag(`reviews-${slug}`, "max");
      revalidatePath(`/product/${slug}`);
    }
    revalidateTag("products", "max");
  },

  categories: (slug) => {
    revalidateTag("categories", "max");
    if (slug) revalidateTag(`category-${slug}`, "max");
    revalidatePath("/categories");
    if (slug) revalidatePath(`/categories/${slug}`);
  },

  "featured-products": () => {
    revalidateTag("featured-products", "max");
    revalidatePath("/");
    revalidatePath("/featured-products");
  },

  shop: () => {
    revalidateTag("shops", "max");
    revalidatePath("/shop");
  },

  offer: (slug) => {
    revalidateTag("offers", "max");
    if (slug) revalidateTag(`offer-${slug}`, "max");
    revalidateTag("shops", "max");
    revalidateTag("brands", "max");
    revalidateTag("categories", "max");
    revalidateTag("featured-products", "max");
    revalidateTag("products", "max");
    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/brands");
    revalidatePath("/categories");
    revalidatePath("/flash-sale");
    revalidatePath(`/shop/offer/`);
    if (slug) revalidatePath(`/shop/offer/${slug}`);
  },

  coupon: revalidatePromotions,

  "gift-product": revalidatePromotions,
};
