import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CartColorOption } from "@/types/props/product";
import { rec, requireString } from "@/lib/json";
import { useIsClient } from "@/hooks/useIsClient";

interface UseCartModalStateParams {
  slug: unknown;
  name: unknown;
}

export function useCartModalState({ slug, name }: UseCartModalStateParams) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [productData, setProductData] = useState<unknown>(null);
  const [selectedColorId, setSelectedColorId] = useState<unknown>(null);
  const [selectedVariant, setSelectedVariant] = useState<unknown>(null);
  const [variantOptions, setVariantOptions] = useState<unknown[]>([]);
  const [colors, setColors] = useState<CartColorOption[]>([]);
  // `productData?.x` / `selectedVariant?.x` reads
  const pdx = rec(productData);
  const sv = rec(selectedVariant);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const mounted = useIsClient();

  const productSlug =
    slug || (name ? requireString(name).toLowerCase().replace(/\s+/g, "-") : "");

  // Reset when the modal closes, and show the loader when it opens for a
  // product (adjusting state during render instead of in the effect below).
  const [lastRequest, setLastRequest] = useState<{ isModalOpen: boolean; productSlug: unknown }>({ isModalOpen: false, productSlug: "" });

  return {
    lastRequest, productSlug, setLastRequest, setLoading, setIsAdded, setProductData,
    setColors, setSelectedColorId, setVariantOptions, setSelectedVariant, productData, pdx,
    setQuantity, selectedVariant, quantity, sv, addingToCart, isAdded, setAddingToCart,
    router, selectedColorId, loading, colors, variantOptions, mounted,
  };
}
