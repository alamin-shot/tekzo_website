import { useEffect, useState } from "react";
import { firstVariant, variantsOf } from "@/helpers/Showcase/variants.helpers";
import { mediaUrl } from "@/helpers/media";
import { isInStockFlag } from "@/helpers/stock";
import { rec } from "@/lib/json";
import { getProductDetails } from "@/services/storefront/productDetails.service";
import type { JsonRecord } from "@/types/json";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

const amount = (value: unknown): number => Math.max(0, Math.trunc(Number(value) || 0));

/** The quick view opens with what the card knows; the variants follow from the API. */
export function useQuickViewProduct(product: ShowcaseProduct) {
  const [details, setDetails] = useState<JsonRecord | null>(null);
  const [variant, setVariant] = useState<JsonRecord | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getProductDetails(product.slug, controller.signal).then(
      (full) => {
        setDetails(full);
        setVariant(firstVariant(full) ?? null);
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Quick view error:", error);
        setFailed(true);
      },
    );
    return () => controller.abort();
  }, [product.slug]);

  const variants = variantsOf(details);
  const price = amount(variant?.final_price) || amount(variant?.regular_price) || product.price;
  const regular = amount(variant?.regular_price);
  const photo = variants.length > 1 ? mediaUrl(rec(variant?.attribute)?.image) : null;
  const shown: ShowcaseProduct = variant
    ? { ...product, price, oldPrice: product.status !== "soon" && regular > price ? regular : 0, photo: photo ?? product.photo }
    : product;

  return {
    shown,
    variants,
    variantId: String(variant?.id ?? ""),
    choose: (id: string) => setVariant(variants.find((item) => String(item.id) === id) ?? variant),
    line: details && variant ? { product: details, variant } : undefined,
    canBuy: !variant || isInStockFlag(variant.stock),
    failed,
  };
}
