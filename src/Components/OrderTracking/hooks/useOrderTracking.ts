import { useOrderTrackingState } from "@/Components/OrderTracking/hooks/useOrderTrackingState";
import { useOrderTrackingTrack } from "@/Components/OrderTracking/hooks/useOrderTrackingTrack";
import { useOrderTrackingGetMobileLineClasses } from "@/Components/OrderTracking/hooks/useOrderTrackingGetMobileLineClasses";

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
