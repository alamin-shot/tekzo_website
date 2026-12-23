import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";

export function useRefurbishedSlugDetailState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sortBy = searchParams.get("sort_by") || "";
  const stock = searchParams.get("stock") || "";
  const [minPrice, setMinPrice] = useState(() => searchParams.get("min_price") || "");
  const [maxPrice, setMaxPrice] = useState(() => searchParams.get("max_price") || "");

  return {
    searchParams, sortBy, stock, minPrice, maxPrice, router, pathname, setMinPrice,
    setMaxPrice,
  };
}
