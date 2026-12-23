import type { TrackingStep } from "@/types/props/checkout";
import { PREPARATION_STATUS_STEPS } from "@/Components/OrderTracking/statusSteps/preparation.statusSteps";
import { DELIVERY_STATUS_STEPS } from "@/Components/OrderTracking/statusSteps/delivery.statusSteps";

export const STATUS_STEPS: TrackingStep[] = [
  ...PREPARATION_STATUS_STEPS,
  ...DELIVERY_STATUS_STEPS,
];
