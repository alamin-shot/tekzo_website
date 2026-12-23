import { STEPS } from "@/data/Dashboard/OrderDetail/OrderStatus/orderStatus.data";

// Helper: get message by status name
export function getStatusMessage(statusName: string) {
  const found = STEPS.find((s) => s.label === statusName);
  return found?.message ?? "";
}
