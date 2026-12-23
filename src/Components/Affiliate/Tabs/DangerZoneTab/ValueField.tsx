import { DiscountTypeDropdown } from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface ValueFieldProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function ValueField({ dangerZoneTab }: ValueFieldProps) {
  const {
    reqDiscountType, setReqDiscountType, isLight, reqDiscountValue, setReqDiscountValue,
  } = dangerZoneTab;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <DiscountTypeDropdown
        value={reqDiscountType}
        onChange={setReqDiscountType}
      />

      {/* Discount Value */}
      <div>
        <label className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}>
          Value {reqDiscountType === "percentage" ? "(%)" : "(৳)"}
        </label>
        <div className="relative">
          <span className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>
            {reqDiscountType === "percentage" ? "%" : "৳"}
          </span>
          <input
            type="number"
            required
            value={reqDiscountValue}
            onChange={(e) => setReqDiscountValue(e.target.value)}
            placeholder={reqDiscountType === "percentage" ? "10" : "500"}
            className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border focus:outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                      }`}
          />
        </div>
      </div>
    </div>
  );
}
