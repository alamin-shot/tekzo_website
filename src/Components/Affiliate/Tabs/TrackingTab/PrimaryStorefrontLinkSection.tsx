import { Link2, Check, Copy } from "lucide-react";
import type { useTrackingTab } from "@/Components/Affiliate/Tabs/TrackingTab/hooks/useTrackingTab";

interface PrimaryStorefrontLinkSectionProps {
  trackingTab: ReturnType<typeof useTrackingTab>;
}

export default function PrimaryStorefrontLinkSection({ trackingTab }: PrimaryStorefrontLinkSectionProps) {
  const { isLight, tracking, handleCopyUrl, copiedUrl, handleSocialShare } = trackingTab;

  return (
    <div className={`rounded-3xl border p-5 transition flex flex-col justify-between ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Primary Storefront Link
          </span>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
              }`}>
            <Link2 className="w-4 h-4" />
          </div>
        </div>
        <div className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 ${
              isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
          <span className={`font-mono text-xs truncate flex-1 select-all ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
            {tracking.primaryUrl}
          </span>
          <button
            type="button"
            onClick={handleCopyUrl}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer flex-shrink-0 ${
                  isLight
                    ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-800"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
          >
            {copiedUrl ? (
              <>
                <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                <span>Copy URL</span>
              </>
            )}
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>1-Click Share:</span>
        <button
          type="button"
          onClick={() => handleSocialShare("whatsapp")}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                isLight ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-emerald-500/15 text-emerald-400"
              }`}
        >
          WhatsApp
        </button>
        <button
          type="button"
          onClick={() => handleSocialShare("facebook")}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                isLight ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-blue-500/15 text-blue-400"
              }`}
        >
          Facebook
        </button>
        <button
          type="button"
          onClick={() => handleSocialShare("telegram")}
          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                isLight ? "bg-sky-50 text-sky-700 border border-sky-200" : "bg-sky-500/15 text-sky-400"
              }`}
        >
          Telegram
        </button>
      </div>
    </div>
  );
}
