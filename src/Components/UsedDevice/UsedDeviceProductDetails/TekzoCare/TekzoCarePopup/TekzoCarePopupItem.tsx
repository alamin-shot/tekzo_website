import { nodeOf } from "@/lib/render";
import { Check } from "lucide-react";
import type { useTekzoCarePopup } from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCarePopup/hooks/useTekzoCarePopup";
import type { JsonRecord } from "@/types/json";
import type { CareAmountData } from "@/types/props/product";

type TekzoCarePopupItemProps = Pick<ReturnType<typeof useTekzoCarePopup>, "setSelectedPlanId"> & {
  plan: JsonRecord;
  isActive: boolean;
  amountData: CareAmountData;
};

export default function TekzoCarePopupItem({ setSelectedPlanId, plan, isActive, amountData }: TekzoCarePopupItemProps) {
  return (
    <div
      onClick={() =>
        setSelectedPlanId((prev: unknown) => (prev === plan.id ? null : plan.id))
      }
      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer select-none transition-all ${
                isActive
                  ? "bg-primary border-transparent text-white"
                  : "shadow-sm  bg-white/30 backdrop-blur-xl rounded-xl border border-gray-100/50 "
              }`}
    >
      {/* Left Selection Checkbox */}
      <div
        className={`shrink-0 mt-0.5 flex items-center justify-center w-4 h-4 rounded border ${isActive ? "bg-white text-[#F26522] border-white" : "border-gray-400"}`}
      >
        {isActive && <Check className="w-3 h-3 stroke-3" />}
      </div>

      {/* Status Indicator Icon */}
      <div className="shrink-0 mt-0.5">
        <Check className="w-3.5 h-3.5 stroke-2" />
      </div>

      {/* Text Information */}
      <div className="flex-1 flex flex-col gap-1 text-[10px] sm:text-xs">
        <p className="font-normal leading-normal">{nodeOf(plan.name)}</p>
        <span className="text-xs sm:text-sm font-bold">
          {nodeOf(amountData.amount)}
        </span>
      </div>
    </div>
  );
}
