"use client";

import { useViewersCount } from "@/hooks/ReuseableComponent/ProductDetails/ViewersCount/useViewersCount";

export default function ViewersCount() {
  const { viewers } = useViewersCount();

  return <span className="text-[10px] lg:text-xs font-semibold text-gray-700">{viewers.toLocaleString()} peoples are viewing this product</span>;
}
