import { Search } from "lucide-react";
import type { useCouponsTab } from "@/Components/Affiliate/Tabs/CouponsTab/hooks/useCouponsTab";

interface AffiliatePromoCouponsSectionProps {
  couponsTab: ReturnType<typeof useCouponsTab>;
}

export default function AffiliatePromoCouponsSection({ couponsTab }: AffiliatePromoCouponsSectionProps) {
  const {
    isLight, searchTerm, setSearchTerm, statusFilter, setStatusFilter,
  } = couponsTab;

  return (
    <div className={`rounded-3xl border p-6 transition-all space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Affiliate Promo Coupons
          </h2>
          <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Distribute exclusive discount codes to your audience with automatic purchase attribution
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className={`pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLight ? "border-slate-100" : "border-dash-border-subtle"
        }`}>
        <div className="relative flex-1 max-w-sm">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search coupon code or description..."
            className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
          />
        </div>

        <div className={`p-1 rounded-xl border flex flex-wrap items-center gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
          {["all", "Active", "Expired"].map((st) => {
            const isActive = statusFilter.toLowerCase() === st.toLowerCase();
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                    isActive
                      ? isLight
                        ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                        : "bg-white/[0.12] text-white font-bold shadow-xs border border-white/10"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                        : "text-dash-text-muted hover:text-dash-text-primary hover:bg-white/[0.04]"
                  }`}
              >
                {st === "all" ? "All" : st}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
