import clientFetchAPI from "@/utils/clientFetchAPI";
import { rec, errMessage } from "@/lib/json";
import {
  str,
  normalizeStatus,
  getStatusIndex,
} from "@/Components/OrderTracking/orderTracking.helpers";
import { STATUS_STEPS } from "@/Components/OrderTracking/orderTracking.data";
import type { TrackingStep } from "@/types/props/checkout";
import type { useOrderTrackingState } from "@/Components/OrderTracking/hooks/useOrderTrackingState";

interface UseOrderTrackingTrackParams {
  orderTrackingState: ReturnType<typeof useOrderTrackingState>;
  activeStep: string | null;
}

export function useOrderTrackingTrack({ orderTrackingState, activeStep }: UseOrderTrackingTrackParams) {
  const { setError, setOrder, setActiveStep, setRawStatus, trackingId, setLoading } = orderTrackingState;

  const handleTrack = async () => {
    setError("");
    setOrder(null);
    setActiveStep(null);
    setRawStatus("");

    if (!trackingId.trim()) {
      setError("Please enter a tracking ID.");
      return;
    }

    setLoading(true);
    try {
      const data = await clientFetchAPI("/order-tracking", "POST", {
        order_number: trackingId.trim(),
      });

      const orderData = rec(data)?.data || data;
      const rawSt = str(rec(orderData)?.status);
      setOrder(orderData);
      setRawStatus(rawSt);
      setActiveStep(normalizeStatus(rawSt) || null);
    } catch (err) {
      setError(errMessage(err) || "No order found with this tracking ID.");
    } finally {
      setLoading(false);
    }
  };

  const currentIdx = activeStep ? getStatusIndex(activeStep) : -1;
  const canceledIdx = getStatusIndex("canceled");

  // Hide "canceled" step if order has progressed past it (processing or beyond)
  const visibleSteps =
    currentIdx > canceledIdx
      ? STATUS_STEPS.filter((s) => s.key !== "canceled")
      : STATUS_STEPS;

  const getStepState = (step: TrackingStep, idx: number) => {
    if (step.key === activeStep && step.key === "canceled") return "canceled";
    if (step.key === activeStep) return "active";
    if (activeStep !== "canceled" && idx < currentIdx) return "done";
    return "idle";
  };

  const getIconClasses = (state: string) => {
    const base =
      "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-sm";
    if (state === "active")
      return `${base} bg-secondary border-secondary text-white scale-110 shadow-teal-200 shadow-lg`;
    if (state === "done")
      return `${base} bg-secondary border-secondary text-white`;
    if (state === "canceled")
      return `${base} bg-red-500 border-red-500 text-white scale-110 shadow-red-200 shadow-lg`;
    return `${base} bg-white border-gray-200 text-gray-300`;
  };

  const getLabelClasses = (state: string) => {
    const base = "text-xs mt-2 text-center tracking-wide";
    if (state === "active" || state === "done")
      return `${base} font-semibold text-secondary`;
    if (state === "canceled") return `${base} font-semibold text-red-500`;
    return `${base} font-medium text-gray-400`;
  };

  const getConnectorClasses = (idx: number) => {
    const state = getStepState(STATUS_STEPS[idx], idx);
    const base = "flex-1 h-0.5 transition-all duration-500 mx-1";
    return state === "done" ? `${base} bg-secondary` : `${base} bg-gray-200`;
  };

  return {
    handleTrack, visibleSteps, getStepState, getIconClasses, getLabelClasses,
    getConnectorClasses,
  };
}
