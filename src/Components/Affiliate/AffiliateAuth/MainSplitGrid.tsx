import { Sparkles, Percent, Wallet, Clock } from "lucide-react";
import RightSideFields from "@/Components/Affiliate/AffiliateAuth/RightSideFields";
import type { useAffiliateAuth } from "@/Components/Affiliate/AffiliateAuth/hooks/useAffiliateAuth";

interface MainSplitGridProps {
  affiliateAuth: ReturnType<typeof useAffiliateAuth>;
}

export default function MainSplitGrid({ affiliateAuth }: MainSplitGridProps) {
  const { isLight } = affiliateAuth;

  return (
    <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-10 gap-8 items-center justify-center">
      {/* Left Side: Value Proposition */}
      <div className="flex-1 max-w-xl space-y-6">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
              isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/10 border-sky-500/20 text-sky-400"
            }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Official Creator & Partner Portal
        </div>

        <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          Monetize your audience with up to <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">12% commission</span>.
        </h1>

        <p className={`text-sm sm:text-base leading-relaxed ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
          Recommend authentic electronics, accessories, and gear to your network with real-time attribution, 30-day tracking cookies, and guaranteed bi-weekly disbursements.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className={`p-4 rounded-2xl border shadow-xs ${isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"}`}>
              <Percent className="w-4 h-4" />
            </div>
            <span className={`text-xs font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>High Rates</span>
            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Up to 12% per sale</span>
          </div>

          <div className={`p-4 rounded-2xl border shadow-xs ${isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"}`}>
              <Wallet className="w-4 h-4" />
            </div>
            <span className={`text-xs font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Instant Payouts</span>
            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>bKash, Nagad & Bank</span>
          </div>

          <div className={`p-4 rounded-2xl border shadow-xs ${isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"}`}>
              <Clock className="w-4 h-4" />
            </div>
            <span className={`text-xs font-bold block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>30-Day Cookie</span>
            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Full attribution</span>
          </div>
        </div>
      </div>

      {/* Right Side: Auth Card */}
      <RightSideFields affiliateAuth={affiliateAuth} />
    </div>
  );
}
