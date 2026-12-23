import { useMemo } from "react";
import { spreadList, requireString, lowerOpt, rec, fieldsOf } from "@/lib/json";
import {
  lowerOr,
  priceOf,
} from "@/Components/Refurbished/RefurbishedSlugDetail/refurbishedSlugDetail.helpers";
import type { useRefurbishedSlugDetailState } from "@/Components/Refurbished/RefurbishedSlugDetail/hooks/useRefurbishedSlugDetailState";

type UseRefurbishedSlugDetailFilteredProductsParams = Pick<
  ReturnType<typeof useRefurbishedSlugDetailState>,
  | "stock" | "minPrice" | "maxPrice" | "sortBy"
> & {
  products: unknown;
  activeBrand: unknown;
};

export function useRefurbishedSlugDetailFilteredProducts({ products, activeBrand, stock, minPrice, maxPrice, sortBy }: UseRefurbishedSlugDetailFilteredProductsParams) {
  // Client-side sorting & filtering on current page products
  const filteredProducts = useMemo(() => {
    let list = spreadList(products);

    if (activeBrand) {
      const bLower = requireString(activeBrand).toLowerCase();
      list = list.filter((p) => {
        const pBrand = lowerOpt(rec(fieldsOf(p).brand)?.slug) || lowerOpt(rec(fieldsOf(p).brand)?.name);
        const pCat = lowerOpt(rec(fieldsOf(p).category)?.slug) || lowerOpt(rec(fieldsOf(p).category)?.name);
        const pName = lowerOr(fieldsOf(p).product_name || fieldsOf(p).name);
        const pSlug = lowerOr(fieldsOf(p).slug);

        return (
          pBrand === bLower ||
          pCat === bLower ||
          (bLower === "apple" && (pCat === "iphone" || pBrand === "apple" || pName.includes("iphone") || pName.includes("apple") || pSlug.includes("iphone"))) ||
          (bLower === "samsung" && (pCat === "galaxy" || pBrand === "samsung" || pName.includes("samsung") || pName.includes("galaxy") || pSlug.includes("samsung"))) ||
          (bLower === "google" && (pCat === "pixel" || pBrand === "google" || pName.includes("pixel") || pName.includes("google") || pSlug.includes("pixel"))) ||
          pName.includes(bLower) ||
          pSlug.includes(bLower)
        );
      });
    }

    if (stock) {
      list = list.filter((p) => {
        if (stock === "in_stock") return fieldsOf(p).is_stock === true || fieldsOf(p).is_stock === 1;
        if (stock === "out_of_stock") return fieldsOf(p).is_stock === false || fieldsOf(p).is_stock === 0;
        return true;
      });
    }

    if (minPrice) {
      list = list.filter((p) => priceOf(p) >= parseFloat(minPrice));
    }
    if (maxPrice) {
      list = list.filter((p) => priceOf(p) <= parseFloat(maxPrice));
    }

    if (sortBy === "price_asc") {
      list.sort((a, b) => priceOf(a) - priceOf(b));
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => priceOf(b) - priceOf(a));
    }

    return list;
  }, [products, activeBrand, stock, minPrice, maxPrice, sortBy]);

  return { filteredProducts };
}
