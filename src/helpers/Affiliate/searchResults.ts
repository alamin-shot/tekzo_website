import type { AffiliateStoreProduct } from "@/types/affiliate";
import type { SearchProduct } from "@/types/product";
import type { PromoterResult } from "@/types/props/affiliate";

/** Store search (/api/search) and demo-catalog rows, in the shape the affiliate product pickers render. */
export const fromSearchProduct = (p: SearchProduct): PromoterResult => ({
  id: String(p.id ?? p.slug),
  slug: p.slug,
  product_name: p.name,
  name: p.name,
  product_image: p.image,
  image: p.image,
  final_price: p.price ?? 0,
  price: p.price ?? 0,
  regular_price: p.regularPrice ?? p.price ?? 0,
  discount_amount: p.discount ?? 0,
});

export const fromStoreProduct = (p: AffiliateStoreProduct): PromoterResult => ({
  id: p.id,
  slug: p.slug,
  product_name: p.name,
  name: p.name,
  product_image: p.image,
  image: p.image,
  final_price: p.price,
  price: p.price,
  regular_price: p.regularPrice,
  discount_amount: Math.max(0, p.regularPrice - p.price),
  category: p.category,
  brand: p.brand,
});

