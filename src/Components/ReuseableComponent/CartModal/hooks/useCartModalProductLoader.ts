import { useEffect } from "react";
import { rec, isList, fieldsOf } from "@/lib/json";
import type { CartColorOption } from "@/types/props/product";
import {
  attrIdOf,
  isInStockVariant,
} from "@/Components/ReuseableComponent/CartModal/cartModal.helpers";
import type { useCartModalState } from "@/Components/ReuseableComponent/CartModal/hooks/useCartModalState";

interface UseCartModalProductLoaderParams {
  cartModalState: ReturnType<typeof useCartModalState>;
  isModalOpen: boolean;
}

export function useCartModalProductLoader({ cartModalState, isModalOpen }: UseCartModalProductLoaderParams) {
  const {
    productSlug, setProductData, setColors, setSelectedColorId, setVariantOptions,
    setSelectedVariant, setLoading,
  } = cartModalState;

  useEffect(() => {
    if (!isModalOpen || !productSlug) {
      return;
    }

    const controller = new AbortController();

    const loadProduct = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/product/${String(productSlug)}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`fetch failed`);
        const json: unknown = await res.json();
        const data = rec(json)?.data;
        if (!data) throw new Error("No product data");

        const variantsRaw = rec(data)?.variants;
        const imagesRaw = rec(data)?.images;
        const allVariants = isList(variantsRaw) ? variantsRaw : [];
        const allImages = isList(imagesRaw) ? imagesRaw : [];

        // 1. Map unique colors from images
        const colorOptions = allImages
          .filter((img) => rec(rec(img)?.attribute)?.id)
          .map((img): CartColorOption => ({
            id: rec(fieldsOf(img).attribute)?.id,
            color: rec(fieldsOf(img).attribute)?.color,
            image: fieldsOf(img).image_path,
          }))
          .filter(
            (value, index, self) =>
              self.findIndex((v) => v.id === value.id) === index,
          );

        // 2. Identify which colors actually have stock
        const colorsWithStock = colorOptions.filter((color) =>
          allVariants.some(
            (v) =>
              attrIdOf(v) === color.id &&
              isInStockVariant(v),
          ),
        );

        // 3. Logic: Show available first. Use a color with stock if available, else fallback to first color.
        const initialColor = colorsWithStock[0] || colorOptions[0];
        const initialColorId = initialColor?.id || null;

        // 4. Filter variants for that specific color
        const initialVariants = allVariants.filter(
          (v) => attrIdOf(v) === initialColorId,
        );

        // 5. Pick the first in-stock variant within that color, or fallback to first overall
        const firstInStock =
          initialVariants.find(isInStockVariant) ||
          initialVariants[0];

        if (controller.signal.aborted) return;
        setProductData(data);
        setColors(colorOptions);
        setSelectedColorId(initialColorId);
        setVariantOptions(initialVariants);
        setSelectedVariant(firstInStock);
      } catch (error) {
        // The cleanup below cancels the request when the modal closes or the
        // product changes (and React Strict Mode runs effects twice in dev) —
        // that's expected, not an error.
        if (controller.signal.aborted || rec(error)?.name === "AbortError") return;
        console.error("CartModal Error:", error);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadProduct();
    return () => controller.abort();
  }, [isModalOpen, productSlug, setColors, setLoading, setProductData, setSelectedColorId, setSelectedVariant, setVariantOptions]);
}
