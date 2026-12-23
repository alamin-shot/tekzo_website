import { Check } from "lucide-react";
import FlatAmountDirectButton from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown/FlatAmountDirectButton";
import type { useDiscountTypeDropdown } from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown/hooks/useDiscountTypeDropdown";
import type { DiscountType } from "@/types/props/affiliate";

type DiscountTypeDropdownSectionProps = Pick<
  ReturnType<typeof useDiscountTypeDropdown>,
  | "isLight" | "setIsOpen"
> & {
  onChange: (value: DiscountType) => void;
  value: DiscountType;
};

export default function DiscountTypeDropdownSection({ isLight, onChange, setIsOpen, value }: DiscountTypeDropdownSectionProps) {
  return (
    <div
      className={`absolute left-0 right-0 top-full mt-1.5 z-40 rounded-2xl p-1.5 shadow-2xl space-y-1 animate-in fade-in-50 zoom-in-95 duration-150 border ${
            isLight
              ? "bg-white border-slate-200 shadow-xl"
              : "bg-dash-card/95 backdrop-blur-xl border-dash-border"
          }`}
    >
      <button
        type="button"
        onClick={() => {
          onChange("percentage");
          setIsOpen(false);
        }}
        className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left transition cursor-pointer ${
              value === "percentage"
                ? isLight
                  ? "bg-sky-50 text-sky-700 border border-sky-200"
                  : "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                : isLight
                ? "hover:bg-slate-50 text-slate-800"
                : "hover:bg-dash-surface text-dash-text-primary"
            }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isLight ? "bg-sky-100 text-sky-600" : "bg-sky-500/20 text-sky-400"
                }`}
          >
            %
          </div>
          <div>
            <p className="font-bold text-xs">Percentage (%)</p>
            <p
              className={`text-[10px] ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
            >
              Deduct % discount from customer cart
            </p>
          </div>
        </div>
        {value === "percentage" && (
          <Check className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
        )}
      </button>

      <FlatAmountDirectButton
        onChange={onChange}
        setIsOpen={setIsOpen}
        value={value}
        isLight={isLight}
      />
    </div>
  );
}
