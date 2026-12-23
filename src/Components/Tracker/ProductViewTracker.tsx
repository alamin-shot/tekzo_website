"use client";

import type { ProductViewTrackerProps } from "@/types/props/layout";
import { useProductViewTracker } from "@/hooks/Tracker/useProductViewTracker";

export default function ProductViewTracker({ product }: ProductViewTrackerProps) {
  useProductViewTracker(product);
  return null;
}
