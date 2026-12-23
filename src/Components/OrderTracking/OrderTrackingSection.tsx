import DesktopSection from "@/Components/OrderTracking/DesktopSection";
import { nodeOf } from "@/lib/render";
import { toDateInput } from "@/lib/json";
import type { useOrderTracking } from "@/Components/OrderTracking/hooks/useOrderTracking";

interface OrderTrackingSectionProps {
  orderTracking: ReturnType<typeof useOrderTracking>;
}

export default function OrderTrackingSection({ orderTracking }: OrderTrackingSectionProps) {
  const {
    activeStepData, visibleSteps, getStepState, activeStep, historyFor, getIconClasses,
    getMobileLineClasses, getBubbleBorderClass, getBubbleLabelClass,
  } = orderTracking;

  return (
    <div className="w-full max-w-5xl">
      {/* DESKTOP */}
      <DesktopSection
        orderTracking={orderTracking}
        activeStepData={activeStepData}
      />

      {/* MOBILE */}
      <div className="flex md:hidden flex-col">
        {visibleSteps.map((step, idx) => {
          const state = getStepState(step, idx);
          const isActive = step.key === activeStep;
          const historyEntry = historyFor(step.key);
          const timestamp =
            historyEntry?.created_at ||
            historyEntry?.updated_at ||
            historyEntry?.date;

          return (
            <div key={step.key} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`${getIconClasses(state).replace("w-12 h-12", "w-10 h-10")}`}
                >
                  {step.icon}
                </div>
                {idx < visibleSteps.length - 1 && (
                  <div className={getMobileLineClasses(state)} />
                )}
              </div>
              <div className="pt-1.5 pb-4 flex-1">
                <div className="flex items-center justify-between">
                  <p
                    className={`text-sm font-semibold ${state === "active" || state === "done" ? "text-secondary" : state === "canceled" ? "text-red-500" : "text-gray-400"}`}
                  >
                    {step.label}
                  </p>
                  {nodeOf(timestamp &&
                    (state === "active" ||
                      state === "done" ||
                      state === "canceled") && (
                      <span className="text-[10px] text-gray-400">
                        {new Date(toDateInput(timestamp)).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    ))}
                </div>
                {isActive && (
                  <div
                    className={`mt-2 bg-white rounded-xl px-4 py-3 text-xs text-gray-500 leading-relaxed shadow border-l-4 ${getBubbleBorderClass()}`}
                  >
                    <p className={getBubbleLabelClass()}>{step.label}</p>
                    {step.message}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
