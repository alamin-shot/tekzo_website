import { useLayoutEffect, useRef } from "react";
import { animate } from "framer-motion";
import type { StageProduct } from "@/types/components/Shop/Offer/offerStage.types";
import { PRICE_DROP } from "@/data/Shop/Offer/offerStage.data";
import { priceAt } from "@/helpers/Shop/Offer/offerStage.helpers";

/** Drops the front product from its old price to the offer price, writing the numbers without React renders. */
export function usePriceDrop(product: StageProduct | undefined, still: boolean) {
  const price = useRef<HTMLElement>(null);
  const percent = useRef<HTMLSpanElement>(null);

  // Before the browser paints, or the final price would flash first
  useLayoutEffect(() => {
    if (!product) return;
    const write = (progress: number) => {
      const now = priceAt(product, progress);
      if (price.current) price.current.textContent = now.price;
      if (percent.current) percent.current.textContent = now.percent;
    };
    if (still || !product.percent) return write(1);
    write(0);
    const drop = animate(0, 1, { duration: PRICE_DROP, ease: "easeOut", onUpdate: write });
    return () => drop.stop();
  }, [product, still]);

  return { price, percent };
}
