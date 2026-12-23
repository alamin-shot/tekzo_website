import { Package, Globe, Calendar } from "lucide-react";
import type { AffiliateLink } from "@/types/affiliate";
import type { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";

type LinkDetailMetaProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
};

export default function LinkDetailMeta({ link, isLight }: LinkDetailMetaProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md flex-shrink-0">
        {link.destinationType === "product" ? (
          <Package className="w-6 h-6" />
        ) : (
          <Globe className="w-6 h-6" />
        )}
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {link.title}
          </h2>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    link.status === "Active"
                      ? isLight
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                      : isLight
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                  }`}
          >
            {link.status}
          </span>
        </div>
        <div className={`flex flex-wrap items-center gap-3 text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          <span className="flex items-center gap-1">
            <Calendar className={`w-3.5 h-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
            Created: {link.createdAt}
          </span>
          <span>•</span>
          <span className={`font-mono font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
            Target: {link.targetPath}
          </span>
          {link.campaignName && (
            <>
              <span>•</span>
              <span className={`font-mono ${isLight ? "text-purple-600 font-semibold" : "text-purple-400"}`}>
                #{link.campaignName}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
