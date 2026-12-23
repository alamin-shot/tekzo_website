import { Check } from "lucide-react";
import type { DiscountType } from "@/types/props/affiliate";
import type { useDiscountTypeDropdown } from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown/hooks/useDiscountTypeDropdown";

type FlatAmountDirectButtonProps = Pick<
  ReturnType<typeof useDiscountTypeDropdown>,
  | "setIsOpen" | "isLight"
> & {
  onChange: (value: DiscountType) => void;
  value: DiscountType;
};

export default function FlatAmountDirectButton({ onChange, setIsOpen, value, isLight }: FlatAmountDirectButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        onChange("flat");
        setIsOpen(false);
      }}
      className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left transition cursor-pointer ${
              value === "flat"
                ? isLight
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                : isLight
                ? "hover:bg-slate-50 text-slate-800"
                : "hover:bg-dash-surface text-dash-text-primary"
            }`}
    >
      <div className="flex items-center gap-2.5">
        <div
          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                  isLight
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-emerald-500/20 text-emerald-400"
                }`}
        >
          ৳
        </div>
        <div>
          <p className="font-bold text-xs">Flat Amount (৳)</p>
          <p
            className={`text-[10px] ${
                    isLight ? "text-slate-500" : "text-dash-text-muted"
                  }`}
          >
            Direct cash discount deducted from total
          </p>
        </div>
      </div>
      {value === "flat" && (
        <Check
          className={`w-4 h-4 ${
                  isLight ? "text-emerald-600" : "text-emerald-400"
                }`}
        />
      )}
    </button>
  );
}
