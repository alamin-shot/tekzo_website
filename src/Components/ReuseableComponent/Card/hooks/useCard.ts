import { useState } from "react";

interface UseCardParams {
  rawCurrentPrice: unknown;
  rawOriginalPrice: unknown;
}

export function useCard({ rawCurrentPrice, rawOriginalPrice }: UseCardParams) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpenedCart, setHasOpenedCart] = useState(false);
  if (isModalOpen && !hasOpenedCart) {
    setHasOpenedCart(true);
  }
  // Inputs
  const currentPrice = Math.trunc(Number(rawCurrentPrice) || 0);
  const originalPrice = Math.trunc(Number(rawOriginalPrice) || 0);

  return { currentPrice, originalPrice, setIsModalOpen, hasOpenedCart, isModalOpen };
}
