import type { Brand } from "@/Components/Brands/BrandsWithFilter/brandsWithFilter.data";
import { str } from "@/lib/render";
import { lowerOpt } from "@/lib/json";

export const firstLetter = (brand: Brand) => {
  const c = (str(brand.name) ?? "").trim().charAt(0).toUpperCase();
  return c >= "A" && c <= "Z" ? c : "#";
};

export const brandHref = (brand: Brand) => `/brands/${lowerOpt(brand?.slug)}`;
