"use client";

import { useViewersCount } from "@/hooks/ReuseableComponent/ProductDetails/ViewersCount/useViewersCount";
import { formatNumber } from "@/lib/formatNumber";

export default function ViewersCount() {
  const { viewers } = useViewersCount();

  return <span className="text-[10px] lg:text-xs font-semibold text-gray-700">{formatNumber(viewers)} peoples are viewing this product</span>;
}
