import { nodeOf } from "@/lib/render";
import { toDateInput } from "@/lib/json";
import type { useOrderTracking } from "@/Components/OrderTracking/hooks/useOrderTracking";
import type { TrackingStep } from "@/types/props/checkout";

interface DesktopSectionProps {
  orderTracking: ReturnType<typeof useOrderTracking>;
  activeStepData: TrackingStep | undefined;
}

export default function DesktopSection({ orderTracking, activeStepData }: DesktopSectionProps) {
  const {
    visibleSteps, getStepState, historyFor, getIconClasses, getLabelClasses,
    getConnectorClasses, getBubbleBorderClass, getBubbleLabelClass, activeStep,
  } = orderTracking;

  return (
    <div className="hidden md:block">
      <div className="flex items-start justify-between">
        {visibleSteps.map((step, idx) => {
          const state = getStepState(step, idx);
          const historyEntry = historyFor(step.key);
          const timestamp =
            historyEntry?.created_at ||
            historyEntry?.updated_at ||
            historyEntry?.date;

          return (
            <div
              key={step.key}
              className="flex items-center flex-1 last:flex-none"
            >
              <div className="flex flex-col items-center">
                <div className={getIconClasses(state)}>{step.icon}</div>
                <span className={getLabelClasses(state)}>
                  {step.label}
                </span>
                {nodeOf(timestamp &&
                  (state === "active" ||
                    state === "done" ||
                    state === "canceled") && (
                    <span className="text-[10px] text-gray-400 mt-1 text-center whitespace-nowrap">
                      {new Date(toDateInput(timestamp)).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </span>
                  ))}
              </div>
              {idx < visibleSteps.length - 1 && (
                <div className={getConnectorClasses(idx)} />
              )}
            </div>
          );
        })}
      </div>

      {/* Message bubble — always shown below active step */}
      {activeStepData && (
        <div className="mt-8">
          <div
            className={`bg-white rounded-2xl px-6 py-5 shadow-md border-l-4 ${getBubbleBorderClass()}`}
          >
            <div className="flex items-center justify-between mb-2">
              <p className={getBubbleLabelClass()}>
                {activeStepData.label}
              </p>
              {(() => {
                const h = historyFor(activeStep);
                const ts = h?.created_at || h?.updated_at || h?.date;
                return ts ? (
                  <span className="text-[10px] text-gray-400">
                    {new Date(toDateInput(ts)).toLocaleString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                ) : null;
              })()}
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              {activeStepData.message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
