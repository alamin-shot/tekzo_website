import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

interface CouponLimitFieldsProps {
  dangerZoneTab: ReturnType<typeof useDangerZoneTab>;
}

export default function CouponLimitFields({ dangerZoneTab }: CouponLimitFieldsProps) {
  const {
    isLight, reqMinOrder, setReqMinOrder, reqMaxDiscount, setReqMaxDiscount,
  } = dangerZoneTab;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className={`block font-semibold ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}>
            Min Order Amount (৳)
          </label>
          <span className={`text-[10px] ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>Optional</span>
        </div>
        <div className="relative">
          <span className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>
            ৳
          </span>
          <input
            type="number"
            value={reqMinOrder}
            onChange={(e) => setReqMinOrder(e.target.value)}
            placeholder="e.g. 2500"
            className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border focus:outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-sky-500"
                      }`}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className={`block font-semibold ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}>
            Max Discount Cap (৳)
          </label>
          <span className={`text-[10px] ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>Optional</span>
        </div>
        <div className="relative">
          <span className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                      isLight ? "text-slate-400" : "text-dash-text-muted"
                    }`}>
            ৳
          </span>
          <input
            type="number"
            value={reqMaxDiscount}
            onChange={(e) => setReqMaxDiscount(e.target.value)}
            placeholder="e.g. 1500"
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
