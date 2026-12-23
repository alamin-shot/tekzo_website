import { STATUS_STEPS } from "@/Components/OrderTracking/orderTracking.data";
import { rec, findList, requireString, fieldsOf } from "@/lib/json";
import { str } from "@/Components/OrderTracking/orderTracking.helpers";
import type { useOrderTrackingState } from "@/Components/OrderTracking/hooks/useOrderTrackingState";

type UseOrderTrackingGetMobileLineClassesParams = Pick<
  ReturnType<typeof useOrderTrackingState>,
  | "activeStep" | "order"
>;

export function useOrderTrackingGetMobileLineClasses({ activeStep, order }: UseOrderTrackingGetMobileLineClassesParams) {
  const getMobileLineClasses = (state: string) => {
    const base = "w-0.5 flex-1 min-h-8 my-1 transition-all duration-500";
    return state === "done" ? `${base} bg-secondary` : `${base} bg-gray-200`;
  };

  const getBubbleBorderClass = () =>
    activeStep === "canceled" ? "border-l-red-400" : "border-l-secondary";

  const getBubbleLabelClass = () =>
    activeStep === "canceled"
      ? "text-[10px] font-bold uppercase tracking-widest text-red-400 mb-1.5"
      : "text-[10px] font-bold uppercase tracking-widest text-secondary mb-1.5";

  const activeStepData = STATUS_STEPS.find((s) => s.key === activeStep);
  const od = rec(order);
  // `order.status_histories?.find((h) => str(h.status).toLowerCase() === key)`
  const historyFor = (key: unknown) => {
    const histories = od?.status_histories;
    return rec(histories === null || histories === undefined ? undefined : findList(histories, (h) => requireString(str(fieldsOf(h).status)).toLowerCase() === key));
  };

  return {
    od, historyFor, activeStepData, getBubbleBorderClass, getBubbleLabelClass,
    getMobileLineClasses,
  };
}
