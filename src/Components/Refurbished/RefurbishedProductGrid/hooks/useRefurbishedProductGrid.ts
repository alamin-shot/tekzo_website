import { useState, useEffect, useMemo } from "react";
import { lengthStrict, rec, lengthOpt, spreadList } from "@/lib/json";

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
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      if (baseUrl) {
        fetch(`${baseUrl}/refurbisheds?per_page=48`)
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
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      if (baseUrl) {
        fetch(`${baseUrl}/refurbished-brands`)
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
