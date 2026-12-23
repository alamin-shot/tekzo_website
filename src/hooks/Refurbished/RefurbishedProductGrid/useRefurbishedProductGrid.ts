import { useState, useEffect, useMemo } from "react";
import { lengthStrict, rec, lengthOpt, spreadList } from "@/lib/json";
import { API_URL, fetchRefurbishedBrandsResponse, fetchRefurbishedsResponse } from "@/services/storefront/public.service";

interface UseRefurbishedProductGridParams {
  initialProducts: unknown;
  brands: unknown;
}

export function useRefurbishedProductGrid({ initialProducts, brands }: UseRefurbishedProductGridParams) {
  // Fallback client-fetched data if mounted standalone without props
  const [clientProducts, setClientProducts] = useState<unknown>([]);
  const [clientBrands, setClientBrands] = useState<unknown>([]);

  useEffect(() => {
    let ignore = false;
    if (!initialProducts || lengthStrict(initialProducts) === 0) {
      if (API_URL) {
        fetchRefurbishedsResponse()
          .then((r) => r.json())
          .then((res: unknown) => {
            if (!ignore) {
              const list = rec(rec(res)?.data)?.data || [];
              if (Number(lengthStrict(list)) > 0) setClientProducts(list);
            }
          })
          .catch((err) => console.error("Client Refurbisheds fetch error:", err));
      }
    }
    return () => {
      ignore = true;
    };
  }, [initialProducts]);

  useEffect(() => {
    let ignore = false;
    if (!brands || lengthStrict(brands) === 0) {
      if (API_URL) {
        fetchRefurbishedBrandsResponse()
          .then((r) => r.json())
          .then((res: unknown) => {
            if (!ignore) {
              const list = rec(res)?.data || [];
              if (Number(lengthStrict(list)) > 0) setClientBrands(list);
            }
          })
          .catch((err) => console.error("Client Refurbished Brands fetch error:", err));
      }
    }
    return () => {
      ignore = true;
    };
  }, [brands]);

  const effectiveProducts = lengthOpt(initialProducts) ? initialProducts : clientProducts;
  const effectiveBrands = lengthOpt(brands) ? brands : clientBrands;

  // The API filters, sorts and pages; the grid shows the list as it comes.
  const filteredProducts = useMemo(() => spreadList(effectiveProducts), [effectiveProducts]);

  return { effectiveBrands, filteredProducts, effectiveProducts };
}
