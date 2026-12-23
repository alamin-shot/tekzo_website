import { useOrderTrackingState } from "@/hooks/OrderTracking/useOrderTrackingState";
import { useOrderTrackingTrack } from "@/hooks/OrderTracking/useOrderTrackingTrack";
import { useOrderTrackingGetMobileLineClasses } from "@/hooks/OrderTracking/useOrderTrackingGetMobileLineClasses";

export function useOrderTracking() {
  const orderTrackingState = useOrderTrackingState();
  const { trackingId, activeStep, order, setTrackingId, loading, error, rawStatus } = orderTrackingState;

  const {
    handleTrack, visibleSteps, getStepState, getIconClasses, getLabelClasses,
    getConnectorClasses,
  } = useOrderTrackingTrack({ orderTrackingState, activeStep });

  const {
    od, historyFor, activeStepData, getBubbleBorderClass, getBubbleLabelClass,
    getMobileLineClasses,
  } = useOrderTrackingGetMobileLineClasses({ activeStep, order });

  return {
    trackingId, setTrackingId, handleTrack, loading, error, order, od, activeStep,
    rawStatus, visibleSteps, getStepState, historyFor, getIconClasses, getLabelClasses,
    getConnectorClasses, activeStepData, getBubbleBorderClass, getBubbleLabelClass,
    getMobileLineClasses,
  };
}
