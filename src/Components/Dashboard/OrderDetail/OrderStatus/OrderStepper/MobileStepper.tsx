import { STATUS_STEPS } from "@/Components/Dashboard/OrderDetail/OrderStatus/orderStatus.data";
import { FiX, FiCheck } from "react-icons/fi";

interface MobileStepperProps {
  isRejected: boolean;
  currentIndex: number;
  getStepLabel: (step: string) => string;
}

export default function MobileStepper({ isRejected, currentIndex, getStepLabel }: MobileStepperProps) {
  return (
    <div className="flex flex-col px-2 py-4 md:hidden">
      {STATUS_STEPS.map((step, index) => {
        const isFirstStep = index === 0;
        const isCompleted = !isRejected && index < currentIndex;
        const isActive = !isRejected && index === currentIndex;
        const isDisabled = isRejected && !isFirstStep;
        const isRejectedStep = isRejected && isFirstStep;
        const isLast = index === STATUS_STEPS.length - 1;

        return (
          <div key={step} className="flex items-start gap-3.5">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    isRejectedStep
                      ? "bg-rose-500 text-white shadow-xs"
                      : isActive
                        ? "bg-[#02a98e] text-white ring-4 ring-[#02a98e]/20 shadow-xs"
                        : isCompleted
                          ? "bg-emerald-500 text-white shadow-xs"
                          : "bg-slate-100 dark:bg-white/10 text-slate-400 border border-slate-200 dark:border-white/10"
                  } ${isDisabled ? "opacity-30" : ""}`}
              >
                {isRejectedStep ? (
                  <FiX size={15} />
                ) : isActive || isCompleted ? (
                  <FiCheck size={15} />
                ) : (
                  <span className="text-[10px] font-bold">{index + 1}</span>
                )}
              </div>
              {!isLast && (
                <div
                  className={`w-0.5 h-7 my-1 ${
                      !isRejected && index < currentIndex
                        ? "bg-emerald-500"
                        : "bg-slate-200 dark:bg-white/10"
                    }`}
                />
              )}
            </div>
            <div className="pt-1 pb-5">
              <span
                className={`text-xs font-bold rounded-lg px-2.5 py-1 shadow-2xs border ${
                    isRejectedStep
                      ? "text-rose-500 border-rose-200 bg-rose-50 dark:bg-rose-500/10 dark:border-rose-500/20"
                      : isActive
                        ? "text-dash-accent-strong border-[#02a98e]/40 dark:border-[#02a98e]/30 bg-[#ebf8f6] dark:bg-[#02a98e]/10"
                        : isCompleted
                          ? "text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10"
                          : "text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/10"
                  } ${isDisabled ? "opacity-30" : ""}`}
              >
                {isRejectedStep ? "Rejected" : getStepLabel(step)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
