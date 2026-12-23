import type { OrderStepperProps } from "@/types/props/dashboard";
import { STATUS_STEPS } from "@/Components/Dashboard/OrderDetail/OrderStatus/orderStatus.data";
import MobileStepper from "@/Components/Dashboard/OrderDetail/OrderStatus/OrderStepper/MobileStepper";
import DesktopStepper from "@/Components/Dashboard/OrderDetail/OrderStatus/OrderStepper/DesktopStepper";

// --- Order Status Stepper ---
export function OrderStepper({ currentStatus }: OrderStepperProps) {
  const isRejected = currentStatus === "Rejected";
  const currentIndex = typeof currentStatus === "string" ? STATUS_STEPS.indexOf(currentStatus) : -1;

  const getStepLabel = (step: string) => {
    switch (step) {
      case "Approved":
        return "Confirmed";
      case "OnWay":
        return "Shipped";
      case "Complete":
        return "Delivered";
      default:
        return step;
    }
  };

  return (
    <div className="py-2">
      {/* Mobile: vertical stepper */}
      <MobileStepper
        isRejected={isRejected}
        currentIndex={currentIndex}
        getStepLabel={getStepLabel}
      />

      {/* md+: horizontal stepper */}
      <DesktopStepper
        isRejected={isRejected}
        currentIndex={currentIndex}
        getStepLabel={getStepLabel}
      />
    </div>
  );
}
