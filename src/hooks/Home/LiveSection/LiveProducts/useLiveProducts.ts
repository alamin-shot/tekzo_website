import { useState } from "react";
import { mapList, fieldsOf, rec } from "@/lib/json";
import type { ReelCardItem } from "@/types/props/home";
import { formatNumber } from "@/lib/formatNumber";

interface UseLiveProductsParams {
  reels: unknown;
}

export function useLiveProducts({ reels }: UseLiveProductsParams) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // `reel.id` threw for a null reel; fieldsOf keeps that.
  const products = mapList(reels, (entry): ReelCardItem => {
    const reel = fieldsOf(entry);
    const product = rec(reel.product);
    return {
    id: reel.id,
    name: product?.product_name || "",
    brand: rec(product?.brand)?.name || "",
    price: `৳${formatNumber(Number(product?.final_price || 0))}`,
    currentPrice: product?.final_price || 0,
    originalPrice: product?.regular_price || 0,
    discount: product?.discount_label || "",
    image: product?.product_image || "/placeholder.jpg",
    videoLink: reel.video_link || "/demo-section.mp4",
  };
  });

  const openModal = (index: number) => {
    setActiveIndex(index);
    setModalOpen(true);
  };

  return { products, openModal, modalOpen, setModalOpen, activeIndex };
}
