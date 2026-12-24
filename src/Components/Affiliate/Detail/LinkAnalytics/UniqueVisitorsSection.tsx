import { Users } from "lucide-react";
import type { useLinkAnalytics } from "@/hooks/Affiliate/Detail/LinkAnalytics/useLinkAnalytics";
import type { AffiliateLink } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type UniqueVisitorsSectionProps = Pick<ReturnType<typeof useLinkAnalytics>, "isLight"> & {
  link: AffiliateLink;
  uniqueRatio: number;
};

export default function UniqueVisitorsSection({ isLight, link, uniqueRatio }: UniqueVisitorsSectionProps) {
  return (
    <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"
          }`}>
        <Users className="w-4 h-4" />
      </div>
      <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
        Unique Visitors
      </span>
      <div className="flex items-baseline gap-1">
        <span className={`text-lg font-black font-mono ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
          {formatNumber(link.uniqueVisitors)}
        </span>
        <span className={`text-[10px] font-bold ${
              isLight ? "text-purple-600" : "text-purple-400"
            }`}>
          ({uniqueRatio}%)
        </span>
      </div>
    </div>
  );
}
