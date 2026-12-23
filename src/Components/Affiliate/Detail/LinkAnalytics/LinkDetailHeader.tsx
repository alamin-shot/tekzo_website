import LinkDetailMeta from "@/Components/Affiliate/Detail/LinkAnalytics/LinkDetailMeta";
import { Check, Copy, Share2 } from "lucide-react";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";

interface LinkDetailHeaderProps {
  linkAnalytics: ReturnType<typeof useLinkAnalytics>;
  link: AffiliateLink;
}

export default function LinkDetailHeader({ linkAnalytics, link }: LinkDetailHeaderProps) {
  const {
    isLight, handleCopyShort, copiedShort, handleCopyFull, copiedFull, shortUrl,
  } = linkAnalytics;

  return (
    <div className={`rounded-3xl border p-6 shadow-xs space-y-4 ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <LinkDetailMeta link={link} isLight={isLight} />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyShort}
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                  : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
          >
            {copiedShort ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className={isLight ? "text-emerald-700" : "text-emerald-400"}>Copied Short</span>
              </>
            ) : (
              <>
                <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                <span>Copy Short URL</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyFull}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md hover:shadow-lg"
          >
            {copiedFull ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Copy Campaign URL</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Copyable URL Display Box */}
      <div className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
          isLight ? "bg-slate-50/80 border-slate-200" : "bg-dash-surface border-dash-border"
        }`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className={`text-[10px] uppercase font-bold flex-shrink-0 ${
              isLight ? "text-slate-500" : "text-dash-text-muted"
            }`}>
            Short Redirect:
          </span>
          <code className={`font-mono truncate select-all ${isLight ? "text-sky-600" : "text-sky-400"}`}>
            {shortUrl}
          </code>
        </div>
        <span className={`text-[11px] flex-shrink-0 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Drops 30-Day Cookie on Hit
        </span>
      </div>
    </div>
  );
}
