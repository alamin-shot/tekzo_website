import type { TrackingStep } from "@/types/props/checkout";
import { PREPARATION_STATUS_STEPS } from "@/data/OrderTracking/statusSteps/preparation.statusSteps";
import { DELIVERY_STATUS_STEPS } from "@/data/OrderTracking/statusSteps/delivery.statusSteps";

export const STATUS_STEPS: TrackingStep[] = [
  ...PREPARATION_STATUS_STEPS,
  ...DELIVERY_STATUS_STEPS,
];
