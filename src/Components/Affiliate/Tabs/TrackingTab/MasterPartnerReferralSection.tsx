import { Sparkles, Check, Copy } from "lucide-react";
import PrimaryStorefrontLinkSection from "@/Components/Affiliate/Tabs/TrackingTab/PrimaryStorefrontLinkSection";
import type { useTrackingTab } from "@/Components/Affiliate/Tabs/TrackingTab/hooks/useTrackingTab";

interface MasterPartnerReferralSectionProps {
  trackingTab: ReturnType<typeof useTrackingTab>;
}

export default function MasterPartnerReferralSection({ trackingTab }: MasterPartnerReferralSectionProps) {
  const { isLight, tracking, handleCopyCode, copiedCode } = trackingTab;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Master Tracking Code */}
      <div className={`rounded-3xl border p-5 transition flex flex-col justify-between ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Master Partner Referral Code
            </span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
              }`}>
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
              isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
            <span className={`font-mono font-black text-base ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {tracking.masterCode}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  isLight
                    ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-800"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
            >
              {copiedCode ? (
                <>
                  <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>
        <p className={`text-[11px] mt-3 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Customers can enter this code manually in their shopping cart or checkout for attribution.
        </p>
      </div>

      {/* Primary Storefront Link */}
      <PrimaryStorefrontLinkSection trackingTab={trackingTab} />
    </div>
  );
}
