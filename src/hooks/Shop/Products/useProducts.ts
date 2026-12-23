import { useState, useEffect } from "react";
import { fetchSampleProductsResponse } from "@/services/storefront/public.service";

export function useProducts() {
  const [products, setProducts] = useState<unknown>([]);
  const [loading, setLoading] = useState(true); // Start as true

  useEffect(() => {
    // 1. `loading` starts true, so the request can begin straight away
    fetchSampleProductsResponse()
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data: unknown) => {
        setProducts(data);
      })
      .catch((err: unknown) => {
        console.error("Failed to fetch products:", err);
      })
      .finally(() => {
        // 2. This runs whether the fetch succeeded or failed
        setLoading(false);
      });
  }, []);

  return { loading, products };
}
