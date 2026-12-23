"use client";

import type { PurchaseTrackerProps } from "@/types/props/layout";
import { usePurchaseTracker } from "@/hooks/Tracker/usePurchaseTracker";

export default function PurchaseTracker({ order }: PurchaseTrackerProps) {
  usePurchaseTracker(order);
  return null;
}
